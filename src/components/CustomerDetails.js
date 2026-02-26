import React from "react";
import "../styles/admin.css";

export default function CustomerDetails() {
  return (
    <div className="content">

      <div className="page-header">
        <div>
          <h3>Customer Details</h3>
          <p>Krisha Suhagiya</p>
        </div>
      </div>

      <div className="dashboard-box">
        <p><strong>Email:</strong> krisha@gmail.com</p>
        <p><strong>Phone:</strong> +91 9876543210</p>
        <p><strong>Total Orders:</strong> 5</p>
        <p><strong>Status:</strong> Active</p>
      </div>

    </div>
  );
}
