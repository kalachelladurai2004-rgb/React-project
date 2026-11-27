import React from "react";
import { Link } from "react-router-dom";
import "./auth.css";
import "./navbar";
function Login(){
    function handleLogin(event) {
    event.preventDefault();
    alert("✅ Login Successful! Welcome to Travel World.");
  }

  return (
    <div className="auth-page">
      <form className="auth-box" onSubmit={handleLogin}>
        <h2>Login</h2>

        <input type="email" placeholder="Email Address" required />
        <input type="password" placeholder="Password" required />

        <button type="submit">Login</button>

        <p className="auth-link">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </form>
    </div>
  );
}
export default Login;