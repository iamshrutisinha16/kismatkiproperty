import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaBuilding, FaLock, FaUserShield } from "react-icons/fa";
import adminApi from "../../adminApi";
import "./AdminLogin.css";

const AdminLogin = () => {
  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const response = await adminApi.post("/admin/login", { adminId, password });
      sessionStorage.setItem("adminToken", response.data.token);

      const requestedPath =
        location.state && location.state.from && location.state.from.pathname;
      navigate(requestedPath && requestedPath.startsWith("/admin/")
        ? requestedPath
        : "/admin", { replace: true });
    } catch (loginError) {
      setError(
        loginError.response && loginError.response.data
          ? loginError.response.data.message
          : "Login nahi ho paya. Network connection check karke dobara try karein."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="admin-login-page">
      <section className="admin-login-card" aria-labelledby="admin-login-title">
        <div className="admin-login-brand">
          <span className="admin-login-logo"><FaBuilding /></span>
          <span>Kismat Ki Property</span>
        </div>

        <div className="admin-login-icon"><FaUserShield /></div>
        <p className="admin-login-eyebrow">SECURE ADMIN ACCESS</p>
        <h1 id="admin-login-title">Welcome back</h1>
        <p className="admin-login-subtitle">Sign in to manage your property listings.</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="admin-id">Admin ID</label>
          <div className="admin-login-input-wrap">
            <FaUserShield aria-hidden="true" />
            <input
              id="admin-id"
              type="text"
              autoComplete="username"
              value={adminId}
              onChange={(event) => setAdminId(event.target.value)}
              required
              maxLength={128}
            />
          </div>

          <label htmlFor="admin-password">Password</label>
          <div className="admin-login-input-wrap">
            <FaLock aria-hidden="true" />
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={12}
              maxLength={256}
            />
          </div>
          <p className="admin-login-password-hint">
            Password must be created once with the backend admin setup command.
          </p>

          {error && <p className="admin-login-error" role="alert">{error}</p>}

          <button type="submit" className="admin-login-submit" disabled={submitting}>
            {submitting ? "Signing in..." : "Sign in securely"}
          </button>
        </form>

        <p className="admin-login-note"><FaLock /> Protected area for authorized administrators only</p>
      </section>
    </main>
  );
};

export default AdminLogin;
