import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, Mail, LockKeyhole, Eye, EyeOff } from "lucide-react";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Enter your email address and password to continue.");
      return;
    }
    navigate("/");
  };

  return (
    <main className="auth-page" id="main-content" tabIndex="-1">
      <section className="auth-card" aria-labelledby="login-heading">
        <div className="auth-logo"><GraduationCap aria-hidden="true" /></div>
        <h1 id="login-heading">Welcome to EduLearn</h1>
        <p className="auth-subtitle">Continue to the student workspace preview.</p>
        <form onSubmit={handleLogin}>
          <label htmlFor="login-email">Email address</label>
          <div className="auth-input"><Mail aria-hidden="true" /><input id="login-email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required /></div>
          <label htmlFor="login-password">Password</label>
          <div className="auth-input"><LockKeyhole aria-hidden="true" /><input id="login-password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(event) => setPassword(event.target.value)} required /><button type="button" className="password-toggle" aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword} onClick={() => setShowPassword((shown) => !shown)}>{showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}</button></div>
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button type="submit" className="auth-submit">Continue to workspace preview</button>
        </form>
        <p className="auth-footer">Don&apos;t have an account? <Link to="/register">Register</Link></p>
        <p className="auth-demo-note">Sign-in is a frontend preview; authentication is not connected.</p>
      </section>
    </main>
  );
}

export default Login;
