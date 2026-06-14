
// src/pages/SignupPage.jsx
import React, { useState, useContext } from "react";
import "../App.css";
import SignupVector from "../assets/SignupVector.png";
import { UserContext } from "../context/UserContext";
import { useNavigate, Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function SignupPage() {
  const [fullname, setFullname] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { setUserInfo } = useContext(UserContext);
  const navigate = useNavigate();

  async function signup(e) {
    e.preventDefault();

    // Basic client validation
    if (!fullname || !username || !email || !password) {
      toast.error("Please fill out all fields");
      return;
    }
    if (fullname.length < 3) {
      toast.error("Full name must be at least 3 characters long");
      return;
    }
    const usernameRegex = /^[a-zA-Z0-9]{3,20}$/;
    if (!usernameRegex.test(username)) {
      toast.error("Please enter a valid username (3-20 alphanumeric characters)");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long");
      return;
    }

    setLoading(true);

    try {
      // Ensure the body keys match the backend schema: 'fullname' (lowercase)
      const bodyPayload = { fullname, username, email, password };

      const response = await fetch("http://localhost:8080/api/v1/users/register", {
        method: "POST",
        body: JSON.stringify(bodyPayload),
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });

      // Attempt to parse JSON (if any)
      const text = await response.text().catch(() => "");
      let payload;
      try {
        payload = text ? JSON.parse(text) : {};
      } catch {
        payload = { message: text };
      }

      if (!response.ok) {
        // show backend message when available
        const msg = payload?.message || payload?.error || `Signup failed: ${response.status}`;
        toast.error(msg);
        setLoading(false);
        return;
      }

      // success
      setUserInfo(payload);
      toast.success("Signup successful! Redirecting...");
      setTimeout(() => navigate("/"), 2000);
    } catch (err) {
      console.error("Signup error:", err);
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="signup-page">
      <ToastContainer position="top-right" autoClose={4000} />
      <div className="signup-container">
        <div className="signup-form-container">
          <h2 className="signup-title">Sign Up</h2>
          <form className="signup-form" onSubmit={signup}>
            <input
              type="text"
              placeholder="Full Name"
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
            />
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit" className="signup-button" disabled={loading}>
              {loading ? "Signing up..." : "Sign Up"}
            </button>
          </form>
          <div className="signup-footer">
            <p>
              Already have an account? <Link to="/login">Log in</Link>
            </p>
          </div>
        </div>
        <div className="signup-image">
          <img src={SignupVector} alt="Signup Vector" />
        </div>
      </div>
    </div>
  );
}

export default SignupPage;
