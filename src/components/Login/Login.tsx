import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUser } from "../../contexts/UserContext";
import abstractLogin from '../../assets/abstract-login.jpg';
import './Login.css';

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useUser();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isSubmitting) return;
    if (!email || !password) return;

    try {
      setIsSubmitting(true);
      await login(email.trim(), password);
      navigate("/dashboard");
    } catch (error) {
      console.error("Login failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-layout">
        {/* LEFT: FORM */}
        <div className="login-form-wrapper">
          <h1>Welcome Back</h1>
          <p className="login-subtext">
            Sign in to continue accessing remote opportunities.
          </p>

          <form onSubmit={handleLogin} className="login-form" noValidate>
            <div className="login-form-group">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="login-form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="btn primary login-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Signing in…" : "Sign In"}
            </button>
          </form>

          <p className="login-footer-text" >
            Don’t have an account?{" "}
            <Link to="/signup">Create one</Link>
          </p>
        </div>

        {/* RIGHT: VISUAL */}
        <div className="login-visual visual-frame" aria-hidden="true">
          <img src={abstractLogin} alt="login image" />
         </div> 
      </div>
    </div>
  );
};

export default Login;
