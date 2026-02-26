import React from "react";
import "../styles/admin.css";

export default function Reports() {
  return (
    <div className="content">
      <div className="page-header">
        <div>
          <h3>Reports & Analytics</h3>
          <p>Business performance overview</p>
        </div>
      </div>

      <div className="row">
        <div className="card green">
          <h6>Total Revenue</h6>
          <h2>₹72,900</h2>
        </div>

        <div className="card">
          <h6>This Month Orders</h6>
          <h2>128</h2>
        </div>

        <div className="card">
          <h6>Best Selling Plant</h6>
          <h2>Rose Plant</h2>
        </div>
      </div>

      <div className="dashboard-box full">
        <h5>Sales Summary</h5>
        <p className="muted">
          Charts will be connected later using Chart.js / Recharts
        </p>
      </div>
    </div>
  );
}
