import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { placeOrder } from "../api/clientApi";
import "../styles/clientCheckout.css";

function ClientCheckout() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    address: "",
    city: "",
    zip: "",
    paymentMethod: "cod"
  });

  useEffect(() => {
    // Get cart from localStorage
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(cart);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const calculateTotals = () => {
    const subtotal = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const delivery = 50;
    const tax = (subtotal + delivery) * 0.05;
    const total = subtotal + delivery + tax;
    return { subtotal, delivery, tax, total };
  };

  const { subtotal, delivery, tax, total } = calculateTotals();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.customerName.trim()) {
      alert("❌ Please enter your name");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.customerEmail)) {
      alert("❌ Please enter a valid email");
      return;
    }
    if (!/^\d{10}$/.test(formData.customerPhone.replace(/\D/g, ""))) {
      alert("❌ Please enter a valid phone number");
      return;
    }
    if (!formData.address.trim()) {
      alert("❌ Please enter your address");
      return;
    }
    if (!formData.city.trim()) {
      alert("❌ Please enter your city");
      return;
    }
    if (!/^\d{5,6}$/.test(formData.zip)) {
      alert("❌ Please enter a valid postal code");
      return;
    }

    try {
      setLoading(true);

      const orderData = {
        customerName: formData.customerName,
        customerEmail: formData.customerEmail,
        customerPhone: formData.customerPhone,
        items: cartItems,
        subtotal,
        delivery,
        tax,
        total,
        shippingAddress: {
          address: formData.address,
          city: formData.city,
          zip: formData.zip
        },
        status: "Pending",
        paymentMethod: formData.paymentMethod,
        notes: ""
      };

      console.log("📤 Sending order data:", orderData);
      const response = await placeOrder(orderData);
      console.log("✅ Order response:", response.data);
      
      // Save userEmail for future orders
      localStorage.setItem("userEmail", formData.customerEmail);
      
      // Clear cart
      localStorage.removeItem("cart");
      
      // Show success and redirect
      alert(`✅ Order placed successfully!\nOrder ID: ${response.data.orderId || response.data.data._id}`);
      navigate("/client/orders");
    } catch (err) {
      console.error("❌ Error placing order:", err.response?.data || err.message);
      alert(`❌ Error: ${err.response?.data?.message || err.message || 'Error placing order. Please try again.'}`);
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout-empty">
        <div className="empty-state">
          <div className="empty-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Add items to your cart before checkout</p>
          <button 
            className="continue-shopping-btn"
            onClick={() => navigate("/client/shop")}
          >
            🛍️ Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="client-checkout-container">
      {/* Header */}
      <div className="checkout-header">
        <h1>🛍️ Checkout</h1>
        <p>Complete your order</p>
      </div>

      <div className="checkout-wrapper">
        {/* Left - Checkout Form */}
        <div className="checkout-left">
          <form onSubmit={handleSubmit} className="checkout-form">
            {/* Customer Info */}
            <div className="form-section">
              <h3>📋 Billing Information</h3>
              <div className="form-row-2">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    name="customerPhone"
                    value={formData.customerPhone}
                    onChange={handleChange}
                    placeholder="+91-9876543210"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="customerEmail"
                  value={formData.customerEmail}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                />
              </div>
            </div>

            {/* Shipping Address */}
            <div className="form-section">
              <h3>📍 Shipping Address</h3>
              <div className="form-group">
                <label>Full Address *</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="123 Street, Building No, Apartment"
                  rows="3"
                  required
                ></textarea>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label>City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Mumbai"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Postal Code *</label>
                  <input
                    type="text"
                    name="zip"
                    value={formData.zip}
                    onChange={handleChange}
                    placeholder="400001"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="form-section">
              <h3>💳 Payment Method</h3>
              <div className="payment-options">
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === "cod"}
                    onChange={handleChange}
                  />
                  <span>Cash on Delivery (COD)</span>
                </label>
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === "card"}
                    onChange={handleChange}
                  />
                  <span>Credit/Debit Card</span>
                </label>
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="upi"
                    checked={formData.paymentMethod === "upi"}
                    onChange={handleChange}
                  />
                  <span>UPI Payment</span>
                </label>
              </div>
            </div>

            <button type="submit" className="place-order-btn" disabled={loading}>
              {loading ? "Processing..." : "Place Order"}
            </button>
          </form>
        </div>

        {/* Right - Order Summary */}
        <div className="checkout-right">
          <div className="order-summary">
            <h3>📦 Order Summary</h3>

            {/* Items */}
            <div className="summary-items">
              {cartItems.map((item) => (
                <div key={item._id} className="summary-item">
                  <div className="item-info">
                    <span className="item-name">{item.name}</span>
                    <span className="item-qty">Qty: {item.quantity}</span>
                  </div>
                  <span className="item-total">
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="summary-divider"></div>

            <div className="summary-totals">
              <div className="total-row">
                <span>Subtotal:</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Delivery:</span>
                <span>₹{delivery.toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Tax (5%):</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>

              <div className="summary-divider"></div>

              <div className="total-row grand-total">
                <span>Total Amount:</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>

            {/* Continue Shopping */}
            <button
              type="button"
              className="continue-shopping"
              onClick={() => navigate("/client/shop")}
            >
              Continue Shopping
            </button>
          </div>

          {/* Trust Badges */}
          <div className="trust-section">
            <h4>Why Shop With Us?</h4>
            <div className="trust-badge">
              <span>🚚</span>
              <p>Fast & Safe Delivery</p>
            </div>
            <div className="trust-badge">
              <span>💯</span>
              <p>100% Genuine Products</p>
            </div>
            <div className="trust-badge">
              <span>🔄</span>
              <p>Easy Returns</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ClientCheckout;
