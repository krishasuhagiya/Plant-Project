import React, { useEffect, useState } from "react";
import "../styles/admin.css";
import {
  getOffers,
  addOffer,
  updateOffer,
  deleteOffer
} from "../api/offerApi";

export default function Offers() {
  const [showForm, setShowForm] = useState(false);
  const [offers, setOffers] = useState([]);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    code: "",
    discount: "",
    expiryDate: "",
    status: "Active"
  });

  useEffect(() => {
    loadOffers();
  }, []);

  const loadOffers = async () => {
    const res = await getOffers();
    setOffers(res.data);
  };

  const resetForm = () => {
    setFormData({
      code: "",
      discount: "",
      expiryDate: "",
      status: "Active"
    });
    setEditId(null);
    setShowForm(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = async () => {
    if (!formData.code || !formData.discount) {
      return alert("Enter coupon & discount");
    }

    if (editId) {
      await updateOffer(editId, formData);
    } else {
      await addOffer(formData);
    }

    resetForm();
    loadOffers();
  };

  const handleEdit = (o) => {
    setEditId(o._id);
    setFormData({
      code: o.code,
      discount: o.discount,
      expiryDate: o.expiryDate?.split("T")[0],
      status: o.status
    });
    setShowForm(true);
  };

  return (
    <div className="content">

      {/* HEADER */}
      <div className="page-header">
        <div>
          <h3>Offers & Coupons</h3>
          <p>Create and manage discounts</p>
        </div>

        <button
          className="btn-green"
          onClick={() => showForm ? resetForm() : setShowForm(true)}
        >
          {showForm ? "← Back" : "+ Add Offer"}
        </button>
      </div>

      {/* FORM */}
      {showForm && (
        <div className="form-card">
          <h4>{editId ? "Edit Offer" : "Add Offer"}</h4>

          <div className="form-grid">
            <div className="form-group">
              <label>Coupon Code</label>
              <input
                name="code"
                value={formData.code}
                onChange={handleChange}
                placeholder="GREEN10"
              />
            </div>

            <div className="form-group">
              <label>Discount (%)</label>
              <input
                type="number"
                name="discount"
                value={formData.discount}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Expiry Date</label>
              <input
                type="date"
                name="expiryDate"
                value={formData.expiryDate}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button className="btn-green" onClick={handleSave}>
              {editId ? "Update" : "Save"}
            </button>
            <button className="btn-outline" onClick={resetForm}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* TABLE */}
      {!showForm && (
        <div className="table-wrapper">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Coupon</th>
                <th>Discount</th>
                <th>Expiry</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {offers.map((o) => (
                <tr key={o._id}>
                  <td>{o.code}</td>
                  <td>{o.discount}%</td>
                  <td>{new Date(o.expiryDate).toLocaleDateString()}</td>
                  <td>
                    <span className={`badge ${o.status === "Active" ? "active" : "inactive"}`}>
                      {o.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn-action edit"
                      onClick={() => handleEdit(o)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn-action delete"
                      onClick={() => deleteOffer(o._id).then(loadOffers)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {offers.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center" }}>
                    No offers found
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
