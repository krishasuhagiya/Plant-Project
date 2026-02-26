import React, { useState, useEffect } from "react";
import { getAllOrders, updateOrderStatus, cancelOrder } from "../api/clientApi";
import "../styles/admin.css";

function AdminAllOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [filterStatus, setFilterStatus] = useState("All");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      console.log("📥 Fetching orders...");
      const res = await getAllOrders();
      console.log("✅ Orders fetched:", res.data);
      setOrders(res.data || []);
    } catch (err) {
      console.error("❌ Error fetching orders:", err.response?.data || err.message);
      alert(`Error: ${err.response?.data?.message || err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, { status: newStatus });
      setOrders(
        orders.map((order) =>
          order._id === orderId ? { ...order, status: newStatus } : order
        )
      );
      if (selectedOrder && selectedOrder._id === orderId) {
        setSelectedOrder({ ...selectedOrder, status: newStatus });
      }
    } catch (err) {
      console.error("Error updating order:", err);
    }
  };

  const handleCancel = async (orderId) => {
    try {
      await cancelOrder(orderId);
      setOrders(orders.filter((order) => order._id !== orderId));
      setSelectedOrder(null);
    } catch (err) {
      console.error("Error cancelling order:", err);
    }
  };

  const filteredOrders =
    filterStatus === "All"
      ? orders
      : orders.filter((order) => order.status === filterStatus);

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "#fff3cd";
      case "Processing":
        return "#cce5ff";
      case "Shipped":
        return "#d1ecf1";
      case "Delivered":
        return "#d4edda";
      case "Cancelled":
        return "#f8d7da";
      default:
        return "#f9f9f9";
    }
  };

  if (loading) {
    return <div style={{ padding: "20px" }}>Loading orders...</div>;
  }

  return (
    <div className="admin-section">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h3> All Customer Orders ({filteredOrders.length})</h3>
        <button 
          onClick={fetchOrders}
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

      <div style={{ marginBottom: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <button
          onClick={() => setFilterStatus("All")}
          style={{
            padding: "8px 16px",
            background: filterStatus === "All" ? "#2ecc71" : "#e0e0e0",
            color: filterStatus === "All" ? "white" : "#333",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          All ({orders.length})
        </button>
        {["Pending", "Processing", "Shipped", "Delivered", "Cancelled"].map(
          (status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              style={{
                padding: "8px 16px",
                background: filterStatus === status ? "#2ecc71" : "#e0e0e0",
                color: filterStatus === status ? "white" : "#333",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              {status} ({orders.filter((o) => o.status === status).length})
            </button>
          )
        )}
      </div>

      {filteredOrders.length > 0 ? (
        <div className="content-card">
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Email</th>
                <th>Total</th>
                <th>Items</th>
                <th>Status</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order._id}>
                  <td>{order.orderId}</td>
                  <td>{order.customerName}</td>
                  <td>{order.customerEmail}</td>
                  <td>₹{order.total.toFixed(2)}</td>
                  <td>{order.items.length}</td>
                  <td>
                    <span
                      className="status-badge"
                      style={{ background: getStatusColor(order.status) }}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button
                      className="btn-small"
                      onClick={() => setSelectedOrder(order)}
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
          <p>No orders found</p>
        </div>
      )}

      {selectedOrder && (
        <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{ maxHeight: "90vh", overflowY: "auto" }}
          >
            <button
              className="close-btn"
              onClick={() => setSelectedOrder(null)}
            >
              ✕
            </button>
            <h2>Order Details - {selectedOrder.orderId}</h2>
            <div className="modal-body">
              <h3>Customer Information</h3>
              <p>
                <strong>Name:</strong> {selectedOrder.customerName}
              </p>
              <p>
                <strong>Email:</strong> {selectedOrder.customerEmail}
              </p>
              <p>
                <strong>Phone:</strong> {selectedOrder.customerPhone}
              </p>

              <h3>Items</h3>
              <ul style={{ listStyle: "none", padding: "0" }}>
                {selectedOrder.items.map((item, idx) => (
                  <li
                    key={idx}
                    style={{
                      padding: "10px",
                      background: "#f9f9f9",
                      marginBottom: "10px",
                      borderRadius: "5px"
                    }}
                  >
                    <p>
                      <strong>{item.name}</strong> x {item.quantity} = ₹
                      {(item.price * item.quantity).toFixed(2)}
                    </p>
                  </li>
                ))}
              </ul>

              <h3>Shipping Address</h3>
              <p>{selectedOrder.shippingAddress.address}</p>
              <p>
                {selectedOrder.shippingAddress.city},{" "}
                {selectedOrder.shippingAddress.zip}
              </p>

              <h3>Price Summary</h3>
              <p>
                <strong>Subtotal:</strong> ₹{selectedOrder.subtotal.toFixed(2)}
              </p>
              <p>
                <strong>Delivery:</strong> ₹{selectedOrder.delivery.toFixed(2)}
              </p>
              <p>
                <strong>Tax:</strong> ₹{selectedOrder.tax.toFixed(2)}
              </p>
              <p style={{ fontSize: "1.2rem", fontWeight: "bold" }}>
                <strong>Total:</strong> ₹{selectedOrder.total.toFixed(2)}
              </p>

              <h3>Order Status</h3>
              <select
                value={selectedOrder.status}
                onChange={(e) =>
                  handleStatusChange(selectedOrder._id, e.target.value)
                }
                style={{
                  padding: "10px",
                  borderRadius: "5px",
                  border: "2px solid #ccc",
                  fontSize: "1rem"
                }}
              >
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>

              <h3>Payment Method</h3>
              <p>{selectedOrder.paymentMethod.toUpperCase()}</p>

              <button
                className="btn-delete"
                onClick={() => {
                  if (
                    window.confirm(
                      "Are you sure you want to cancel this order?"
                    )
                  ) {
                    handleCancel(selectedOrder._id);
                  }
                }}
                style={{ marginTop: "20px" }}
              >
                Cancel Order
              </button>
            </div>
          </div>
        </div>
        
      )}
    </div>
   
  );
}

export default AdminAllOrders;
