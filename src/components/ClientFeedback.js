import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { submitFeedback } from "../api/clientApi";
import "../styles/clientFeedback.css";

function ClientFeedback() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    rating: 5
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      await submitFeedback(formData);

      setSuccess(true);

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
        rating: 5
      });

      setTimeout(()=>setSuccess(false),4000);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="feedback-page">

      {/* ========= SAME DASHBOARD NAVBAR ========= */}
      <nav className="new-navbar">
        <div className="nav-container">

          <div className="logo">
            🌿 GreenLeaf
          </div>

          <ul className="menu">
            <li onClick={()=>navigate("/client")}>Home</li>
            <li onClick={()=>navigate("/client/shop")}>Shop</li>
            <li onClick={()=>navigate("/client/orders")}>Orders</li>
            <li onClick={()=>navigate("/client/wishlist")}>Wishlist</li>
            <li className="active">Feedback</li>
          </ul>

          <button
            className="cart-button"
            onClick={()=>navigate("/client/shop")}
          >
            🛒 Cart
          </button>

        </div>
      </nav>


      {/* ========= HEADER ========= */}
      <div className="feedback-header-new">
        <h1>💬 Your Feedback Matters</h1>
        <p>Help us grow better 🌱</p>
      </div>


      {/* ========= FORM SECTION ========= */}
      <div className="feedback-container">

        <form className="feedback-form-new" onSubmit={handleSubmit}>

          <h2>Send Feedback</h2>

          {success &&
            <div className="success-box">
              ✅ Feedback Submitted Successfully!
            </div>
          }

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone (Optional)"
            value={formData.phone}
            onChange={handleChange}
          />

          <select
            name="rating"
            value={formData.rating}
            onChange={handleChange}
          >
            <option value={5}>⭐⭐⭐⭐⭐ Excellent</option>
            <option value={4}>⭐⭐⭐⭐ Good</option>
            <option value={3}>⭐⭐⭐ Average</option>
            <option value={2}>⭐⭐ Fair</option>
            <option value={1}>⭐ Poor</option>
          </select>

          <textarea
            name="message"
            placeholder="Write your feedback..."
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button disabled={loading}>
            {loading ? "Sending..." : "Submit Feedback"}
          </button>

        </form>

      </div>


      {/* ========= SAME FOOTER ========= */}
      <footer className="new-footer">
        🌿 Green Leaf Nursery © 2024 | All Rights Reserved
      </footer>

    </div>
  );
}

export default ClientFeedback;