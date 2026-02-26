import React, { useEffect, useState } from "react";
import "../styles/admin.css";
import {
  getAllPlants,
  addPlant,
  updatePlant,
  deletePlant
} from "../api/plantApi";

export default function Products() {
  // =========================
  // STATES
  // =========================
  const [plants, setPlants] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [image, setImage] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    description: "",
    plantType: "",
    sunlight: "",
    watering: ""
  });

  // =========================
  // LOAD DATA
  // =========================
  useEffect(() => {
    loadPlants();
  }, []);

  const loadPlants = async () => {
    const res = await getAllPlants();
    setPlants(res.data);
  };

  // =========================
  // HANDLE CHANGE
  // =========================
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // =========================
  // RESET FORM
  // =========================
  const resetForm = () => {
    setFormData({
      name: "",
      category: "",
      price: "",
      stock: "",
      description: "",
      plantType: "",
      sunlight: "",
      watering: ""
    });
    setImage(null);
    setEditId(null);
    setShowForm(false);
  };

  // =========================
  // SUBMIT (ADD / UPDATE)
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });
    if (image) data.append("image", image);

    if (editId) {
      await updatePlant(editId, data);
    } else {
      await addPlant(data);
    }

    resetForm();
    loadPlants();
  };

  // =========================
  // EDIT
  // =========================
  const handleEdit = (p) => {
    setEditId(p._id);
    setFormData({
      name: p.name || "",
      category: p.category || "",
      price: p.price || "",
      stock: p.stock || "",
      description: p.description || "",
      plantType: p.plantType || "",
      sunlight: p.sunlight || "",
      watering: p.watering || ""
    });
    setShowForm(true);
  };

  // =========================
  // DELETE
  // =========================
  const handleDelete = async (id) => {
    if (window.confirm("Delete this plant?")) {
      await deletePlant(id);
      loadPlants();
    }
  };

  // =========================
  // JSX
  // =========================
  return (
    <div className="content">

      {/* HEADER */}
      <div className="page-header">
        <div>
          <h3>Manage Plants</h3>
          <p>Complete plant information</p>
        </div>

        <button
          className="btn-green"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          + Add Plant
        </button>
      </div>

      {/* FORM */}
      {showForm && (
        <div className="form-card plant-form">
          <h4>{editId ? "Edit Plant" : "Add New Plant"}</h4>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">

              <div className="form-group">
                <label>Plant Name</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Category</label>
                <input
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Price (₹)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                />
              </div>

              {/* <div className="form-group">
                <label>Stock</label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                />
              </div> */}

              <div className="form-group">
                <label>Plant Type</label>
                <select
                  name="plantType"
                  value={formData.plantType}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  <option value="Indoor">Indoor</option>
                  <option value="Outdoor">Outdoor</option>
                  <option value="Medicinal">Medicinal</option>
                </select>
              </div>

              <div className="form-group">
                <label>Sunlight</label>
                <select
                  name="sunlight"
                  value={formData.sunlight}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div className="form-group">
                <label>Watering</label>
                <select
                  name="watering"
                  value={formData.watering}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div className="form-group full">
                <label>Description</label>
                <textarea
                  name="description"
                  rows="3"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group full">
                <label>Plant Image</label>
                <input
                  type="file"
                  onChange={(e) => setImage(e.target.files[0])}
                />
              </div>
            </div>

            <div className="form-actions">
              <button className="btn-green">
                {editId ? "Update Plant" : "Save Plant"}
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
                <th>Name</th>
                <th>Category</th>
                <th>Type</th>
                <th>Sunlight</th>
                <th>Watering</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Description</th>
                <th>Image</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {plants.map((p) => (
                <tr key={p._id}>
                  <td>{p.name}</td>
                  <td>{p.category}</td>
                  <td>{p.plantType || "-"}</td>
                  <td>{p.sunlight || "-"}</td>
                  <td>{p.watering || "-"}</td>
                  <td>₹{p.price}</td>
                  <td>{p.stock}</td>
                   <td>{p.description || "-"}</td>

                  <td>
                    {p.image ? (
                      <img
                        src={`http://localhost:5000${p.image}`}
                        alt={p.name}
                        style={{
                          width: "45px",
                          height: "45px",
                          objectFit: "cover",
                          borderRadius: "4px"
                        }}
                      />
                    ) : (
                      "No Image"
                    )}
                  </td>

                  <td>
                    <button
                      className="btn-action edit"
                      onClick={() => handleEdit(p)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn-action delete"
                      onClick={() => handleDelete(p._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {plants.length === 0 && (
                <tr>
                  <td colSpan="9" style={{ textAlign: "center" }}>
                    No plants found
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
