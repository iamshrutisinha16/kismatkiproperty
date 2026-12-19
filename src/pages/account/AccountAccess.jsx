import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, CheckCircle2, Home, LockKeyhole, Mail, UserRound } from "lucide-react";
import userApi from "../../userApi";
import "./AccountAccess.css";

const AccountAccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isSignup = location.pathname === "/signup";
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const getDestination = () => {
    const fromState = location.state && location.state.from;
    const queryReturnTo = new URLSearchParams(location.search).get("returnTo");
    const returnTo =
      fromState && typeof fromState.pathname === "string"
        ? `${fromState.pathname}${fromState.search || ""}${fromState.hash || ""}`
        : queryReturnTo;

    if (!returnTo || !returnTo.startsWith("/") || returnTo.startsWith("//")) {
      return "/";
    }
    return returnTo;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const response = await userApi.post(
        isSignup ? "/users/signup" : "/users/login",
        isSignup
          ? formData
          : { email: formData.email, password: formData.password }
      );
      const { token, user } = response.data;

      if (!token || !user) {
        throw new Error("The server did not create a sign-in session.");
      }

      sessionStorage.setItem("userToken", token);
      sessionStorage.setItem("userEmail", user.email);
      sessionStorage.setItem("userName", user.username);
      window.dispatchEvent(new Event("user-auth-change"));

      const destination = getDestination();
      navigate(destination, { replace: true });

      if (destination.includes("#")) {
        const anchor = destination.split("#")[1];
        window.setTimeout(() => {
          document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth" });
        }, 250);
      }
    } catch (authError) {
      console.error("Account access error:", authError);
      setError(
        authError.response?.data?.message ||
          authError.message ||
          "Request complete nahi ho payi. Dobara try karein."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inquiryReturn = { from: { pathname: "/", hash: "#property-inquiry" } };

  return (
    <main className="account-auth-page">
      <div className="account-auth-shell">
        <aside className="account-auth-showcase">
          <Link to="/" className="account-auth-brand">
            <img src="/assets/kkplogo.png" alt="" />
            <span>Kismat Ki Property</span>
          </Link>

          <div className="account-auth-showcase-copy">
            <span className="account-auth-kicker">EXPLORE FREELY</span>
            <h1>Find the right property move for you.</h1>
            <p>
              Browse listings without an account. Sign in when you&apos;re ready to send an inquiry.
            </p>
          </div>

          <div className="account-auth-benefits">
            <span><CheckCircle2 /> Explore public property listings</span>
            <span><CheckCircle2 /> Save your details securely</span>
            <span><CheckCircle2 /> Send inquiries when signed in</span>
          </div>

          <div className="account-auth-showcase-footer">
            <Home size={17} /> Trusted property guidance, one step at a time.
          </div>
        </aside>

        <section className="account-auth-card" aria-labelledby="account-auth-title">
          <span className="account-auth-mobile-mark">
            <Home size={18} /> Kismat Ki Property
          </span>
          <span className="account-auth-kicker">
            {isSignup ? "CREATE YOUR ACCOUNT" : "MEMBER SIGN IN"}
          </span>
          <h2 id="account-auth-title">
            {isSignup ? "Start exploring" : "Welcome back"}
          </h2>
          <p className="account-auth-description">
            {isSignup
              ? "Create an account to send property inquiries."
              : "Sign in to continue with your property inquiry."}
          </p>

          <form className="account-auth-form" onSubmit={handleSubmit}>
            {isSignup && (
              <label className="account-auth-field">
                <span>Your name</span>
                <span className="account-auth-input">
                  <UserRound size={18} aria-hidden="true" />
                  <input
                    type="text"
                    name="username"
                    autoComplete="name"
                    placeholder="Enter your name"
                    value={formData.username}
                    onChange={handleChange}
                    minLength={2}
                    maxLength={60}
                    required
                  />
                </span>
              </label>
            )}

            <label className="account-auth-field">
              <span>Email address</span>
              <span className="account-auth-input">
                <Mail size={18} aria-hidden="true" />
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  maxLength={254}
                  required
                />
              </span>
            </label>

            <label className="account-auth-field">
              <span>Password</span>
              <span className="account-auth-input">
                <LockKeyhole size={18} aria-hidden="true" />
                <input
                  type="password"
                  name="password"
                  autoComplete={isSignup ? "new-password" : "current-password"}
                  placeholder={isSignup ? "At least 8 characters" : "Enter your password"}
                  value={formData.password}
                  onChange={handleChange}
                  minLength={isSignup ? 8 : undefined}
                  maxLength={128}
                  required
                />
              </span>
            </label>

            {error && <p className="account-auth-error" role="alert">{error}</p>}

            <button type="submit" className="account-auth-submit" disabled={submitting}>
              {submitting
                ? "Please wait..."
                : isSignup
                  ? "Create account"
                  : "Sign in"}
              {!submitting && <ArrowRight size={17} />}
            </button>
          </form>

          <p className="account-auth-switch">
            {isSignup ? "Already have an account?" : "New to Kismat Ki Property?"}{" "}
            {isSignup ? (
              <Link to="/login" state={inquiryReturn}>Sign in</Link>
            ) : (
              <Link to="/signup" state={inquiryReturn}>Create an account</Link>
            )}
          </p>

          <Link to="/" className="account-auth-explore">Continue exploring properties</Link>
        </section>
      </div>
    </main>
  );
};

export default AccountAccess;
