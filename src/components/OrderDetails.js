import React from "react";
import "../styles/admin.css";

export default function OrderDetails() {
  return (
    <div className="content">

      <div className="page-header">
        <div>
          <h3>Order Details</h3>
          <p>Order #ORD1025</p>
        </div>
      </div>

      <div className="dashboard-box">
        <h5>Customer Info</h5>
        <p><strong>Name:</strong> Krisha Suhagiya</p>
        <p><strong>Email:</strong> krisha@gmail.com</p>
        <p><strong>Address:</strong> Surat, Gujarat</p>
      </div>

      <div className="dashboard-box">
        <h5>Order Items</h5>
        <table className="custom-table">
          <thead>
            <tr>
              <th>Plant</th>
              <th>Qty</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Rose Plant</td>
              <td>2</td>
              <td>₹500</td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
}
