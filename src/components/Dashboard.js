import React from "react";
import "../styles/admin.css";

export default function Dashboard() {
  return (
    <div className="content">

      {/* =======================
         WELCOME SECTION
      ======================= */}
      <div className="dashboard-welcome">
        <h3>Welcome back, Admin 🌿</h3>
        <p>Here’s what’s happening with your plant store today.</p>
      </div>

      {/* =======================
         STAT CARDS
      ======================= */}
      <div className="row">
        <div className="card green">
          <h6>Total Plants</h6>
          <h2>120</h2>
        </div>

        <div className="card">
          <h6>Total Orders</h6>
          <h2>45</h2>
        </div>

        <div className="card">
          <h6>Total Customers</h6>
          <h2>89</h2>
        </div>

        <div className="card">
          <h6>Low Stock Items</h6>
          <h2>7</h2>
        </div>
      </div>

     

        {/* QUICK ACTIONS */}
        <div className="dashboard-box">
          <h5>Quick Actions</h5>
          <div className="quick-actions">
            <button className="btn-green">Add Plant</button>
            <button className="btn-outline">View Orders</button>
            <button className="btn-outline">Manage Stock</button>
          </div>
        </div>
      </div>

     
  );
}
