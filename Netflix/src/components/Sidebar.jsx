import React from "react";
import { LuLogIn, LuUserPlus } from "react-icons/lu";

const Sidebar = ({ activeForm, setActiveForm }) => {
  return (
    <div className="sidebar">
      <div className="logo">H</div>

      <div className="sidebar-icons">
        <div
          className={
            activeForm === "login" ? "sidebar-item active" : "sidebar-item"
          }
          onClick={() => setActiveForm("login")}
        >
          <LuLogIn size={30} />
          <p>Sign In</p>
        </div>

        <div
          className={
            activeForm === "signup" ? "sidebar-item active" : "sidebar-item"
          }
          onClick={() => setActiveForm("signup")}
        >
          <LuUserPlus size={30} />
          <p>Sign Up</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
