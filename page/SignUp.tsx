import React, { useState } from "react";
import { registerUser } from "../services/authService";
import { useNavigate } from "react-router-dom";
import Loader from "./Loader";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const navigate = useNavigate();

  const handleSignup = async () => {
    try {
      setLoading(true);
      setNameError("");
      setEmailError("");
      setPhoneError("");
      setPasswordError("");
      setConfirmPasswordError("");

      if (!name) {
        setNameError("Full name is required");
        setLoading(false);
        return;
      }

      if (!email) {
        setEmailError("Email is required");
        setLoading(false);
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        setEmailError("Enter a valid email address");
        setLoading(false);
        return;
      }

      if (!phone) {
        setPhoneError("Phone number is required");
        setLoading(false);
        return;
      }

      if (!password) {
        setPasswordError("Password is required");
        setLoading(false);
        return;
      }

      if (password.length < 6) {
        setPasswordError("Password must be at least 6 characters");
        setLoading(false);
        return;
      }

      if (!confirmPassword) {
        setConfirmPasswordError("Please confirm your password");
        setLoading(false);
        return;
      }

      if (password !== confirmPassword) {
        setConfirmPasswordError("Passwords do not match");
        setLoading(false);
        return;
      }

      await registerUser(name, email, phone, password);
      navigate("/dashboard");
    } catch (error: any) {
      console.error("Signup failed", error);

      const message = error.response?.data?.message;

      if (message?.toLowerCase().includes("email")) {
        setEmailError("Email already exists");
      } else if (message?.toLowerCase().includes("phone")) {
        setPhoneError("Phone number already registered");
      } else {
        setEmailError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f3f4f6" }}>
      {loading && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.3)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999,
          }}
        >
          <Loader />
        </div>
      )}

      <div
        style={{
          height: "10vh",
          background: "linear-gradient(90deg, #43a047, #ffa000)",
          display: "flex",
          alignItems: "center",
          padding: "0 30px",
          color: "#fff",
          fontSize: "40px",
          fontWeight: "800",
        }}
      >
        Juggle St.
      </div>

      <div
        style={{
          minHeight: "calc(100vh - 70px)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "40px 20px",
        }}
      >
        <div
          style={{
            width: "450px",
            padding: "30px",
            textAlign: "center",
          }}
        >
          <h1
            style={{
              color: "#2e7d32",
              fontSize: "45px",
              fontWeight: "800",
              marginBottom: "10px",
            }}
          >
            Juggle St.
          </h1>

          <p
            style={{
              color: "#2e7d32",
              fontSize: "25px",
              fontWeight: "700",
              marginBottom: "30px",
            }}
          >
            Create your account
          </p>

          {/* Full Name */}
          <input
            placeholder="Full Name*"
            onChange={(e) => setName(e.target.value)}
            style={{
              width: "100%",
              padding: "20px",
              marginBottom: "10px",
              borderRadius: "12px",
              border: "none",
              background: "#e9ecef",
              fontSize: "14px",
              outline: "none",
              boxSizing: "border-box",
            }}
          />
          {nameError && (
            <p
              style={{
                color: "red",
                fontSize: "14px",
                marginBottom: "15px",
                textAlign: "left",
              }}
            >
              {nameError}
            </p>
          )}

          {/* Email */}
          <input
            placeholder="Email*"
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "20px",
              marginBottom: "10px",
              borderRadius: "12px",
              border: "none",
              background: "#e9ecef",
              fontSize: "14px",
              outline: "none",
              boxSizing: "border-box",
            }}
          />
          {emailError && (
            <p
              style={{
                color: "red",
                fontSize: "14px",
                marginBottom: "15px",
                textAlign: "left",
              }}
            >
              {emailError}
            </p>
          )}

          {/* Phone */}
          <input
            placeholder="Phone Number*"
            onChange={(e) => setPhone(e.target.value)}
            style={{
              width: "100%",
              padding: "20px",
              marginBottom: "10px",
              borderRadius: "12px",
              border: "none",
              background: "#e9ecef",
              fontSize: "14px",
              outline: "none",
              boxSizing: "border-box",
            }}
          />
          {phoneError && (
            <p
              style={{
                color: "red",
                fontSize: "14px",
                marginBottom: "15px",
                textAlign: "left",
              }}
            >
              {phoneError}
            </p>
          )}

          {/* Password */}
          <input
            type="password"
            placeholder="Password*"
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "20px",
              marginBottom: "10px",
              borderRadius: "12px",
              border: "none",
              background: "#e9ecef",
              fontSize: "14px",
              outline: "none",
              boxSizing: "border-box",
            }}
          />
          {passwordError && (
            <p
              style={{
                color: "red",
                fontSize: "14px",
                marginBottom: "15px",
                textAlign: "left",
              }}
            >
              {passwordError}
            </p>
          )}

          {/* Confirm Password */}
          <input
            type="password"
            placeholder="Confirm Password*"
            onChange={(e) => setConfirmPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "20px",
              marginBottom: "10px",
              borderRadius: "12px",
              border: "none",
              background: "#e9ecef",
              fontSize: "14px",
              outline: "none",
              boxSizing: "border-box",
            }}
          />
          {confirmPasswordError && (
            <p
              style={{
                color: "red",
                fontSize: "14px",
                marginBottom: "15px",
                textAlign: "left",
              }}
            >
              {confirmPasswordError}
            </p>
          )}

          {/* Signup Button */}
          <button
            onClick={handleSignup}
            disabled={loading}
            style={{
              width: "100%",
              padding: "20px",
              borderRadius: "12px",
              border: "none",
              background: "#ffa000",
              color: "#fff",
              fontWeight: "600",
              fontSize: "15px",
              cursor: "pointer",
              marginBottom: "20px",
            }}
          >
            {loading ? <Loader /> : "Sign Up"}
          </button>

          {/* Navigate to Login */}
          <p style={{ fontSize: "14px", color: "#444" }}>
            Already have an account?{" "}
            <span
              onClick={() => navigate("/")}
              style={{
                color: "#2e7d32",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Login here
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
