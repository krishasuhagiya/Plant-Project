import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaBars, FaBell, FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import "../styles/admin.css";

export default function Header({ toggleSidebar }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const getTitle = () => {
    switch (location.pathname) {
      case "/products":
        return "Manage Plants";
      case "/categories":
        return "Categories";
      case "/stock":
        return "Stock";
      case "/orders":
        return "Orders";
      case "/customers":
        return "Customers";
      case "/reports":
        return "Reports";
      case "/feedback":
        return "Feedback";
      case "/offers":
        return "Offers & Coupons";
      case "/settings":
        return "Settings";
      case "/profile":
        return "Admin Profile";
      default:
        return "Dashboard";
    }
  };

  return (
    <div className="header">
      <div className="header-left">
        <FaBars className="menu-btn" onClick={toggleSidebar} />
        <h4>{getTitle()}</h4>
      </div>

      <div className="header-right">
      

        {/* PROFILE DROPDOWN */}
        <div className="profile-wrapper">
          <FaUserCircle
            size={26}
            className="icon"
            onClick={() => setOpen(!open)}
          />

          {open && (
            <div className="profile-dropdown">
              <span onClick={() => navigate("/profile")}>Profile</span>
              <span onClick={logout}>
                <FaSignOutAlt /> Logout
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
