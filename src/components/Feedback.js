import React from "react";
import "../styles/admin.css";

export default function Feedback() {
  return (
    <div className="content">
      <div className="page-header">
        <div>
          <h3>Customer Reviews</h3>
          <p>Manage customer feedback & ratings</p>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Rating</th>
              <th>Review</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Krisha</td>
              <td>⭐⭐⭐⭐⭐</td>
              <td>Very healthy plants!</td>
              <td><span className="badge active">Approved</span></td>
              <td>
                <button className="btn-action edit">Hide</button>
              </td>
            </tr>

            <tr>
              <td>Amit</td>
              <td>⭐⭐⭐⭐</td>
              <td>Good packaging</td>
              <td><span className="badge inactive">Pending</span></td>
              <td>
                <button className="btn-action edit">Approve</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
