const jwt = require("jsonwebtoken");
const User = require("../models/User");
const ApiError = require("../utils/apiError");
const asyncHandler = require("../utils/asyncHandler");

exports.protect = asyncHandler(async (req, _res, next) => {
  const token = req.cookies?.token || req.headers.authorization?.replace(/^Bearer\s+/i, "");

  if (!token) {
    return next(ApiError.unauthorized("Sign in to continue"));
  }

  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    return next(ApiError.unavailable("Authentication is not configured"));
  }

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return next(ApiError.unauthorized("Your session has expired. Sign in again."));
  }

  const user = await User.findById(payload.id);
  if (
    !user ||
    payload.tokenVersion !== (user.tokenVersion || 0) ||
    user.changedPasswordAfter(payload.iat)
  ) {
    return next(ApiError.unauthorized("Your session is no longer valid"));
  }

  req.user = user;
  next();
});

exports.authorize = (...roles) => (req, _res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return next(ApiError.forbidden("You do not have permission to do that"));
  }
  next();
};
