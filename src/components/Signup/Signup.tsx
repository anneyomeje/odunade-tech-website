import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUser } from "../../contexts/UserContext";
import abstractSignup from '../../assets/abstract-signup.jpg';
import "./Signup.css";

const Signup: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [location, setLocation] = useState("");
  const [newsletter, setNewsletter] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useUser();
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isSubmitting) return;
    if (!name || !email || !password) return;

    try {
      setIsSubmitting(true);

      // Mock signup → auto-login
      await login(email.trim(), password);

      navigate("/dashboard");
    } catch (error) {
      console.error("Signup failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-layout">
        {/* LEFT: FORM */}
        <div className="signup-form-wrapper">
          <h1>Create your account</h1>
          <p className="signup-subtext">
            Join thousands accessing remote opportunities worldwide.
          </p>

          <form onSubmit={handleSignup} className="signup-form" noValidate>
            <div className="signup-form-group">
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="signup-form-group">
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

            <div className="signup-form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="signup-form-group">
              <label htmlFor="location">Location (optional)</label>
              <input
                id="location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <label className="signup-checkbox">
              <input
                type="checkbox"
                checked={newsletter}
                onChange={(e) => setNewsletter(e.target.checked)}
              />
              <span>Send me updates and new opportunities</span>
            </label>

            <button
              type="submit"
              className="btn primary signup-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Creating account…" : "Create account"}
            </button>
          </form>

          <p className="signup-footer-text">
            Already have an account?{" "}
            <Link to="/login">Sign in</Link>
          </p>
        </div>

        {/* RIGHT: VISUAL */}
        <div className="signup-visual visual-frame" aria-hidden="true" >
          <img src={abstractSignup} alt="signup image" />
        </div>
      </div>
    </div>
  );
};

export default Signup;
