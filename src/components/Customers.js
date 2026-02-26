import React from "react";
import "../styles/admin.css";

export default function Customers() {
  return (
    <div className="content">

      {/* =======================
         PAGE HEADER
      ======================= */}
      <div className="page-header">
        <div>
          <h3>Customers</h3>
          <p>View and manage your registered customers</p>
        </div>
      </div>

      {/* =======================
         FILTER BAR
      ======================= */}
      <div className="filter-bar">
        <input type="text" placeholder="Search by name or email..." />

        <select>
          <option>All Status</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
      </div>

      {/* =======================
         CUSTOMERS TABLE
      ======================= */}
      <div className="table-wrapper">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Total Orders</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="customer-cell">
                <div className="avatar">K</div>
                <span>Krisha Suhagiya</span>
              </td>
              <td>krisha@gmail.com</td>
              <td>+91 98765 43210</td>
              <td>5</td>
              <td><span className="badge active">Active</span></td>
              <td>
                <button className="btn-action view">View</button>
                <button className="btn-action edit">Block</button>
              </td>
            </tr>

            <tr>
              <td className="customer-cell">
                <div className="avatar">A</div>
                <span>Amit Patel</span>
              </td>
              <td>amit@gmail.com</td>
              <td>+91 91234 56789</td>
              <td>2</td>
              <td><span className="badge active">Active</span></td>
              <td>
                <button className="btn-action view">View</button>
                <button className="btn-action edit">Block</button>
              </td>
            </tr>

            <tr>
              <td className="customer-cell">
                <div className="avatar">N</div>
                <span>Neha Shah</span>
              </td>
              <td>neha@gmail.com</td>
              <td>+91 99887 66554</td>
              <td>1</td>
              <td><span className="badge inactive">Inactive</span></td>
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
