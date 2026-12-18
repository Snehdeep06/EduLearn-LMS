const jwt = require("jsonwebtoken");

jest.mock("./models/User", () => ({
  findById: jest.fn(),
}));

jest.mock("./utils/logger", () => ({
  info: jest.fn(),
}));

const User = require("./models/User");
const { logout } = require("./controllers/authController");
const { protect } = require("./middleware/auth");

const secret = "test-secret-with-at-least-thirty-two-characters";
const originalSecret = process.env.JWT_SECRET;

describe("logout token invalidation", () => {
  let user;

  beforeAll(() => {
    process.env.JWT_SECRET = secret;
  });

  afterAll(() => {
    if (originalSecret === undefined) {
      delete process.env.JWT_SECRET;
    } else {
      process.env.JWT_SECRET = originalSecret;
    }
  });

  beforeEach(() => {
    jest.clearAllMocks();
    user = {
      _id: "user-123",
      email: "student@example.test",
      tokenVersion: 0,
      save: jest.fn(async function save() {
        return this;
      }),
      changedPasswordAfter: jest.fn(() => false),
    };
    User.findById.mockResolvedValue(user);
  });

  it("increments tokenVersion and rejects a token issued before logout", async () => {
    const oldToken = jwt.sign(
      { id: user._id, tokenVersion: user.tokenVersion },
      secret,
      { expiresIn: "1h" }
    );
    const clearCookie = jest.fn();
    const json = jest.fn();
    const response = {
      clearCookie,
      status: jest.fn().mockReturnThis(),
      json,
    };

    await logout({ user }, response, jest.fn());

    expect(user.tokenVersion).toBe(1);
    expect(user.save).toHaveBeenCalledWith({ validateBeforeSave: false });
    expect(clearCookie).toHaveBeenCalledWith("token", expect.objectContaining({
      httpOnly: true,
      sameSite: "lax",
      path: "/",
    }));
    expect(response.status).toHaveBeenCalledWith(200);

    const next = jest.fn();
    await protect(
      { cookies: { token: oldToken }, headers: {} },
      {},
      next
    );

    expect(User.findById).toHaveBeenCalledWith(user._id);
    expect(next).toHaveBeenCalledWith(
      expect.objectContaining({ statusCode: 401, message: "Your session is no longer valid" })
    );
  });
});
