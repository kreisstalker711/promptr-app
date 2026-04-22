import { useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";

function LoginPage({ app }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ email: false, password: false });
  const [loading] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
      password: password.length < 6,
    };

    setErrors(nextErrors);

    if (!nextErrors.email && !nextErrors.password) {
      app.login(email);
    }
  };

  if (loading) {
    return <Loader visible={loading} />;
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="brand-wrap login-brand">
          <img src="/logo.png" alt="PromptCart Logo" height="20" />
        </div>

        <div className="login-card">
          <h2 className="form-title">Welcome back</h2>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setErrors((current) => ({ ...current, email: false }));
                }}
                placeholder="you@example.com"
                className={errors.email ? "error" : ""}
              />
              <div className={`error-message${errors.email ? " show" : ""}`}>Please enter a valid email</div>
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setErrors((current) => ({ ...current, password: false }));
                }}
                placeholder="••••••••"
                className={errors.password ? "error" : ""}
              />
              <div className={`error-message${errors.password ? " show" : ""}`}>Password must be at least 6 characters</div>
            </div>

            <button type="submit" className="login-btn">
              Login
            </button>
          </form>

          <div className="divider">
            <span>or</span>
          </div>

          <Link to="/" className="guest-link">
            Continue as Guest →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
