import React, { useEffect, useState } from "react";
import "../styles/admin.css";
import { getProfile } from "../api/authApi";
import { FaUserCircle } from "react-icons/fa";

export default function Profile() {
  const [admin, setAdmin] = useState({});

  useEffect(() => {
    getProfile().then((res) => setAdmin(res.data));
  }, []);

  return (
    <div className="content">
      <div className="page-header">
        <h3>Admin Profile</h3>
        <p>Your account information</p>
      </div>

      <div className="profile-card">

        {/* ICON AVATAR */}
        <div className="profile-avatar">
          <FaUserCircle size={120} className="profile-avatar-icon" />
        </div>

        <div className="profile-info">
          <h4>{admin.name}</h4>
          <p>{admin.email}</p>
        </div>

        <div className="profile-meta">
          <div>
            <span>Role</span>
            <b>Super Admin</b>
          </div>
          <div>
            <span>Status</span>
            <b className="active-text">Active</b>
          </div>
        </div>

      </div>
    </div>
  );
}
