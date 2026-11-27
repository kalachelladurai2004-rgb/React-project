import React from "react";
import { Link } from "react-router-dom";
import "./auth.css";
import "./navbar";
function Register(){
    function handleSignup(event) {
    event.preventDefault();
    alert("🎉 Account Created Successfully! Please Login.");
  }

  return (
    <div className="auth-page">
      <form className="auth-box" onSubmit={handleSignup}>
        <h2>Create Account</h2>

        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email Address" required />
        <input type="password" placeholder="Create Password" required />

        <button type="submit">Sign Up</button>

        <p className="auth-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}
export default Register;