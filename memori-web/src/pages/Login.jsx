import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email.trim() || !password) {
      return;
    }

    alert("Login UI is working! Backend authentication will be added later.");
  };

  return (
    <main className="auth-page">

      <div className="aurora aurora-one"></div>
      <div className="aurora aurora-two"></div>

      <Link to="/" className="auth-brand">
        <span className="brand-icon">m</span>
        <span>memori</span>
      </Link>

      <section className="auth-card">

        <div className="auth-heading">

          <div className="auth-symbol">✦</div>

          <p className="auth-eyebrow">
            WELCOME BACK
          </p>

          <h1>Good to see you.</h1>

          <p>
            Your memories are waiting for you.
            Sign in to continue.
          </p>

        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-group">

            <label htmlFor="email">
              Email address
            </label>

            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

          </div>

          <div className="form-group">

            <div className="password-label">
              <label htmlFor="password">
                Password
              </label>

              <button
                type="button"
                className="text-link"
                onClick={() =>
                  alert("Password recovery will be added with the backend.")
                }
              >
                Forgot password?
              </button>
            </div>

            <div className="password-wrapper">

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>

          </div>

          <label className="remember-option">
            <input type="checkbox" />
            <span>Remember me</span>
          </label>

          <button type="submit" className="auth-submit">
            Sign in <span>→</span>
          </button>

        </form>

        <div className="auth-divider">
          <span>NEW TO MEMORI?</span>
        </div>

        <p className="auth-switch">
          Don't have an account?
          <Link to="/signup"> Create account</Link>
        </p>

      </section>

      <p className="auth-footer">
        Your memories deserve a safe place. ♡
      </p>

    </main>
  );
}

export default Login;