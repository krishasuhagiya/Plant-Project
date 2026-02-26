import React from "react";
import "../styles/admin.css";

export default function Orders() {
  return (
    <div className="content">

      {/* =======================
         PAGE HEADER
      ======================= */}
      <div className="page-header">
        <div>
          <h3>Orders</h3>
          <p>Manage customer orders and delivery status</p>
        </div>
      </div>

      {/* =======================
         FILTER BAR
      ======================= */}
      <div className="filter-bar">
        <input type="text" placeholder="Search by order ID or customer..." />

        <select>
          <option>All Status</option>
          <option>Pending</option>
          <option>Delivered</option>
          <option>Cancelled</option>
        </select>

        <input type="date" />
      </div>

      {/* =======================
         ORDERS TABLE
      ======================= */}
      <div className="table-wrapper">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Plant</th>
              <th>Amount</th>
              <th>Order Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>#ORD1025</td>
              <td>Krisha Suhagiya</td>
              <td>Rose Plant</td>
              <td>₹450</td>
              <td>12 Jan 2026</td>
              <td><span className="badge pending">Pending</span></td>
              <td>
                <button className="btn-action view">View</button>
                <button className="btn-action edit">Update</button>
              </td>
            </tr>

            <tr>
              <td>#ORD1024</td>
              <td>Amit Patel</td>
              <td>Aloe Vera</td>
              <td>₹320</td>
              <td>11 Jan 2026</td>
              <td><span className="badge active">Delivered</span></td>
              <td>
                <button className="btn-action view">View</button>
              </td>
            </tr>

            <tr>
              <td>#ORD1023</td>
              <td>Neha Shah</td>
              <td>Money Plant</td>
              <td>₹560</td>
              <td>10 Jan 2026</td>
              <td><span className="badge cancelled">Cancelled</span></td>
              <td>
                <button className="btn-action view">View</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
}
