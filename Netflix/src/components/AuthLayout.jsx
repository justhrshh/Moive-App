import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Login from "../pages/Login";
import Signup from "../pages/Singup";
import "../styles/auth.css";
import loginImage from "../assets/loginimage.jpg";
import signupImage from "../assets/signupimage.jpg";

const AuthLayout = () => {
  const [activeForm, setActiveForm] = useState("login");

  return (
    <div className="auth-container">
      <Sidebar activeForm={activeForm} setActiveForm={setActiveForm} />

      <div className="blue-panel">
        <h1>{activeForm === "login" ? "Welcome Back." : "Create Account."}</h1>

        <p>
          {activeForm === "login"
            ? "Sign in to continue your journey."
            : "Join us and start your journey."}
        </p>

        <img
          src={activeForm === "login" ? loginImage : signupImage}
          alt="auth-image"
          className="auth-image"
        />
      </div>

      <div className="form-panel">
        {activeForm === "login" ? <Login /> : <Signup setActiveForm={setActiveForm} />}
      </div>
    </div>
  );
};

export default AuthLayout;
