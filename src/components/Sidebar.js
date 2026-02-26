import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaLeaf,
  FaHome,
  FaShoppingCart,
  FaUsers,
  FaTags,
  FaWarehouse,
  FaChartLine,
  FaCommentDots,
  FaGift,
  FaCog,
  FaSignOutAlt
} from "react-icons/fa";
import "../styles/admin.css";

export default function Sidebar({ collapsed }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className={`sidebar ${collapsed ? "collapsed" : ""}`}>

      {/* LOGO */}
      <div className="sidebar-logo">
        <FaLeaf />
        {!collapsed && <span>Plant Admin</span>}
      </div>

      {/* MENU */}
      <ul className="sidebar-menu">

        <li>
          <NavLink to="/" end>
            <FaHome />
            {!collapsed && <span>Dashboard</span>}
          </NavLink>
        </li>

        <li>
          <NavLink to="/products">
            <FaLeaf />
            {!collapsed && <span>Manage Plants</span>}
          </NavLink>
        </li>

        <li>
          <NavLink to="/categories">
            <FaTags />
            {!collapsed && <span>Categories</span>}
          </NavLink>
        </li>

        <li>
          <NavLink to="/stock">
            <FaWarehouse />
            {!collapsed && <span>Stock</span>}
          </NavLink>
        </li>

        <li>
          <NavLink to="/admin/customer-orders">
            <FaShoppingCart />
            {!collapsed && <span>Orders</span>}
          </NavLink>
        </li>

        <li>
          <NavLink to="/customers">
            <FaUsers />
            {!collapsed && <span>Customers</span>}
          </NavLink>
        </li>

       <li>
          <NavLink to="/admin/customer-feedback">
            <FaCommentDots />
            {!collapsed && <span>Customer Feedback</span>}
          </NavLink>
        </li>


        <li>
          <NavLink to="/offers">
            <FaGift />
            {!collapsed && <span>Offers</span>}
          </NavLink>
        </li>

       
        <li>
          <NavLink to="/settings">
            <FaCog />
            {!collapsed && <span>Settings</span>}
          </NavLink>
        </li>

      </ul>

     <div className="sidebar-logout" onClick={logout}>
        <FaSignOutAlt />
        {!collapsed && <span>Logout</span>}
      </div>

    </div>
  );
}
