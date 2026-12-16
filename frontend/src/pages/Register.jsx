import { useState } from "react";
import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

function Register() {
  const [message, setMessage] = useState("");
  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage("Account creation isn’t connected in this preview, so no account was created.");
  };

  return (
    <main className="auth-page" id="main-content" tabIndex="-1">
      <section className="auth-card" aria-labelledby="register-heading">
        <div className="auth-logo"><GraduationCap aria-hidden="true" /></div>
        <h1 id="register-heading">Create your account</h1>
        <p className="auth-subtitle">Explore the student workspace preview.</p>
        <form className="register-form" onSubmit={handleSubmit}>
          <label htmlFor="register-name">Full name</label>
          <input className="register-input" id="register-name" type="text" autoComplete="name" placeholder="Enter your name" required />
          <label htmlFor="register-email">Email address</label>
          <input className="register-input" id="register-email" type="email" autoComplete="email" placeholder="you@example.com" required />
          <label htmlFor="register-password">Password</label>
          <input className="register-input" id="register-password" type="password" autoComplete="new-password" placeholder="Create a password" minLength={8} required />
          <button className="register-submit" type="submit">Preview registration</button>
        </form>
        {message && <p className="form-feedback" role="status">{message}</p>}
        <p className="auth-footer">Already have an account? <Link to="/login">Login</Link></p>
      </section>
    </main>
  );
}

export default Register;
