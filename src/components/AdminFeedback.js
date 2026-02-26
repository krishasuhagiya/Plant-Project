import React, { useState, useEffect } from "react";
import { getAllFeedback } from "../api/clientApi";
import "../styles/admin.css";

function AdminFeedback() {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFeedback, setSelectedFeedback] = useState(null);

  useEffect(() => {
    fetchFeedback();
  }, []);

  const fetchFeedback = async () => {
    try {
      setLoading(true);
      const res = await getAllFeedback();
      setFeedback(res.data);
    } catch (err) {
      console.error("Error fetching feedback:", err);
    } finally {
      setLoading(false);
    }
  };

  const getRatingStars = (rating) => {
    return "⭐".repeat(rating) + "☆".repeat(5 - rating);
  };

  if (loading) {
    return <div style={{ padding: "20px" }}>Loading feedback...</div>;
  }

  return (
    <div className="admin-section">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h3> Customer Feedback ({feedback.length})</h3>
        <button 
          onClick={fetchFeedback}
          style={{
            padding: "8px 16px",
            background: "#2ecc71",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "14px"
          }}
        >
           Refresh
        </button>
      </div>

      {feedback.length > 0 ? (
        <div className="content-card">
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Rating</th>
                <th>Message</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {feedback.map((item) => (
                <tr key={item._id}>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.phone || "N/A"}</td>
                  <td>{getRatingStars(item.rating)}</td>
                  <td className="message-cell">
                    {item.message.substring(0, 50)}...
                  </td>
                  <td>{new Date(item.createdAt).toLocaleDateString()}</td>
                  <td>
                    <span className="status-badge">{item.status}</span>
                  </td>
                  <td>
                    <button
                      className="btn-small"
                      onClick={() => setSelectedFeedback(item)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </div>
      ) : (
        <div className="empty-state">
          <p>No feedback received yet</p>
        </div>
      )}

      {selectedFeedback && (
        <div className="modal-overlay" onClick={() => setSelectedFeedback(null)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setSelectedFeedback(null)}
            >
              ✕
            </button>
            <h2>Feedback Details</h2>
            <div className="modal-body">
              <p>
                <strong>Name:</strong> {selectedFeedback.name}
              </p>
              <p>
                <strong>Email:</strong> {selectedFeedback.email}
              </p>
              <p>
                <strong>Phone:</strong> {selectedFeedback.phone || "N/A"}
              </p>
              <p>
                <strong>Rating:</strong>{" "}
                {getRatingStars(selectedFeedback.rating)}
              </p>
              <p>
                <strong>Message:</strong>
              </p>
              <div className="message-box">
                <p>{selectedFeedback.message}</p>
              </div>
              <p>
                <strong>Date:</strong>{" "}
                {new Date(selectedFeedback.createdAt).toLocaleString()}
              </p>
              <p>
                <strong>Status:</strong> {selectedFeedback.status}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminFeedback;
