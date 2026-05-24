import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { removeCurrentUser } from "../redux/authSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const currentUser = useSelector((state) => state.auth.currentUser);

  const handleLogout = () => {
    dispatch(removeCurrentUser());
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">▶</span>
        <span className="brand-name">NetFlix</span>
      </div>

      <div className="navbar-center">
        <span className="nav-tag">Popular</span>
        <span className="nav-tag">Trending</span>
        <span className="nav-tag">New</span>
      </div>

      <div className="navbar-right">
        <div className="user-pill">
          <div className="user-avatar">
            {currentUser?.name?.charAt(0).toUpperCase() || "U"}
          </div>
          <span className="user-name">{currentUser?.name || "User"}</span>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;