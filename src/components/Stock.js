import React, { useEffect, useState } from "react";
import "../styles/admin.css";
import {
  getAllStock,
  addStock,
  updateStock
} from "../api/stockApi";

export default function Stock() {
  const [stocks, setStocks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    plantName: "",
    quantity: ""
  });

  useEffect(() => {
    loadStock();
  }, []);

  const loadStock = async () => {
    const res = await getAllStock();
    setStocks(res.data);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData({ plantName: "", quantity: "" });
    setEditId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await updateStock(editId, formData);
    } else {
      await addStock(formData);
    }

    resetForm();
    loadStock();
  };

  const handleEdit = (s) => {
    setEditId(s._id);
    setFormData({
      plantName: s.plantName,
      quantity: s.quantity
    });
    setShowForm(true);
  };

  return (
    <div className="content">

      {/* HEADER */}
      <div className="page-header">
        <div>
          <h3>Stock Management</h3>
          <p>Track and manage plant inventory</p>
        </div>

        <button
          className="btn-green"
          onClick={() => {
            showForm ? resetForm() : setShowForm(true);
          }}
        >
          {showForm ? "← Back to Stock" : "+ Add Stock"}
        </button>
      </div>

      {/* FORM */}
      {showForm && (
        <div className="form-card">
          <h4>{editId ? "Update Stock" : "Add New Stock"}</h4>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">

              <div className="form-group">
                <label>Plant Name</label>
                <input
                  name="plantName"
                  value={formData.plantName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Quantity</label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            <div className="form-actions">
              <button className="btn-green">
                {editId ? "Update" : "Save"}
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={resetForm}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TABLE */}
      {!showForm && (
        <div className="table-wrapper">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Plant</th>
                <th>Available Stock</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {stocks.map((s) => (
                <tr key={s._id}>
                  <td>{s.plantName}</td>
                  <td>{s.quantity}</td>
                  <td>
                    <span
                      className={`badge ${
                        s.quantity <= 5 ? "inactive" : "active"
                      }`}
                    >
                      {s.quantity <= 5 ? "Low Stock" : "In Stock"}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn-action edit"
                      onClick={() => handleEdit(s)}
                    >
                      Update
                    </button>
                  </td>
                </tr>
              ))}

              {stocks.length === 0 && (
                <tr>
                  <td colSpan="4" style={{ textAlign: "center" }}>
                    No stock found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
}
