import React, { useEffect, useState } from "react";
import "../styles/admin.css";
import {
  getCategories,
  addCategory,
  deleteCategory,
  updateCategory
} from "../api/categoryApi";

export default function Categories() {
  const [showForm, setShowForm] = useState(false);
  const [categories, setCategories] = useState([]);
  const [editId, setEditId] = useState(null);
  const [image, setImage] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    status: "Active"
  });

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    const res = await getCategories();
    setCategories(res.data);
  };

  const resetForm = () => {
    setFormData({ name: "", status: "Active" });
    setImage(null);
    setEditId(null);
    setShowForm(false);
  };

  const handleEdit = (cat) => {
    setEditId(cat._id);
    setFormData({
      name: cat.name,
      status: cat.status
    });
    setShowForm(true);
  };

  const handleSave = async () => {
    if (!formData.name) return alert("Enter category name");

    const data = new FormData();
    data.append("name", formData.name);
    data.append("status", formData.status);
    if (image) data.append("image", image);

    if (editId) {
      await updateCategory(editId, data);
    } else {
      await addCategory(data);
    }

    resetForm();
    loadCategories();
  };

  return (
    <div className="content">

      {/* HEADER */}
      <div className="page-header">
        <div>
          <h3>Categories</h3>
          <p>Manage plant categories</p>
        </div>

        <button className="btn-green" onClick={() => showForm ? resetForm() : setShowForm(true)}>
          {showForm ? "← Back" : "+ Add Category"}
        </button>
      </div>

      {/* FORM */}
      {showForm && (
        <div className="form-card">
          <h4>{editId ? "Edit Category" : "Add Category"}</h4>

          <div className="form-grid">
            <div className="form-group">
              <label>Category Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>

            <div className="form-group full">
              <label>Category Image</label>
              <input type="file" onChange={(e) => setImage(e.target.files[0])} />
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
                <th>Image</th>
                <th>Category</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((c) => (
                <tr key={c._id}>
                  <td>
                    {c.image && (
                      <img
                        src={`http://localhost:5000${c.image}`}
                        alt={c.name}
                        style={{ width: 40, height: 40, objectFit: "cover" }}
                      />
                    )}
                  </td>
                  <td>{c.name}</td>
                  <td>
                    <span className={`badge ${c.status === "Active" ? "active" : "inactive"}`}>
                      {c.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn-action edit"
                      onClick={() => handleEdit(c)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn-action delete"
                      onClick={() => deleteCategory(c._id).then(loadCategories)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {categories.length === 0 && (
                <tr>
                  <td colSpan="4" style={{ textAlign: "center" }}>
                    No categories found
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
