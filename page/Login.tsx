import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { loginUser } from "../services/authService";
import { useNavigate } from "react-router-dom";
import Loader from "./Loader";
import Header from "./Header";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      setLoading(true);
      setEmailError("");
      setPasswordError("");

      if (!email) {
        setEmailError("Email is required");
        return;
      }

      if (!password) {
        setPasswordError("Password is required");
        return;
      }

      await loginUser(email, password);
      navigate("/dashboard");
    } catch (error: any) {
      const message = error.response?.data?.message;

      if (message?.toLowerCase().includes("email")) {
        setEmailError("Email not found");
      } else if (message?.toLowerCase().includes("password")) {
        setPasswordError("Incorrect password");
      } else {
        setEmailError("Invalid email");
        setPasswordError("Invalid password");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      {loading && (
        <div className="login-loader-overlay">
          <Loader />
        </div>
      )}

      <Header />

      <div className="login-content">
        <div className="login-box">
          <h1 className="login-title">Juggle St.</h1>
          <p className="login-subtitle">Login to your account</p>

          <div className="login-field">
            <div className="login-float-label">
              <input
                id="email"
                className={`login-input ${emailError ? "login-input--error" : ""}`}
                placeholder=" "
                onChange={(e) => setEmail(e.target.value)}
              />
              <label htmlFor="email">Email*</label>
            </div>
            {emailError && <p className="login-error">{emailError}</p>}
          </div>

          <div className="login-field">
            <div className="login-float-label login-input-wrapper">
              <input
                id="password"
                className={`login-input ${passwordError ? "login-input--error" : ""}`}
                type={showPassword ? "text" : "password"}
                placeholder=" "
                onChange={(e) => setPassword(e.target.value)}
              />
              <label htmlFor="password">Password*</label>
              <span
                className="login-eye"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            {passwordError && <p className="login-error">{passwordError}</p>}
          </div>

          <p className="login-forgot">Forgot password?</p>

          <button
            className="login-btn"
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? <Loader /> : "Log in"}
          </button>

          <p className="login-signup-text">
            Don't have an account?{" "}
            <span
              className="login-signup-link"
              onClick={() => navigate("/signup")}
            >
              Sign Up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
