import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCustomerOrders, cancelOrder } from "../api/clientApi";
import "../styles/clientOrders.css";

function ClientOrders() {

  const navigate = useNavigate();

  const [orders,setOrders]=useState([]);
  const [selectedOrder,setSelectedOrder]=useState(null);
  const [filterStatus,setFilterStatus]=useState("All");
  const [loading,setLoading]=useState(true);

  const customerEmail =
    localStorage.getItem("userEmail") || "customer@example.com";

  useEffect(()=>{
    fetchOrders();
  },[]);

  const fetchOrders = async ()=>{
    try{
      const res = await getCustomerOrders(customerEmail);
      setOrders(res.data || []);
    }finally{
      setLoading(false);
    }
  };

  const filteredOrders =
    filterStatus==="All"
      ? orders
      : orders.filter(o=>o.status===filterStatus);

  const getStatusColor=(status)=>{
    return `status-${status?.toLowerCase()}`;
  };

  const handleCancelOrder=async(id)=>{
    if(!window.confirm("Cancel order?")) return;

    await cancelOrder(id);
    setOrders(orders.filter(o=>o._id!==id));
    setSelectedOrder(null);
  };

  if(loading)
    return <div className="orders-loading">📦 Loading Orders...</div>;

  return(
    <div className="orders-page">

      {/* ========= NAVBAR ========= */}
      <nav className="new-navbar">
        <div className="nav-container">

          <div className="logo">🌿 GreenLeaf</div>

          <ul className="menu">
            <li onClick={()=>navigate("/client")}>Home</li>
            <li onClick={()=>navigate("/client/shop")}>Shop</li>
            <li className="active">Orders</li>
            <li onClick={()=>navigate("/client/wishlist")}>Wishlist</li>
            <li onClick={()=>navigate("/client/feedback")}>Feedback</li>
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
      <div className="orders-header-new">
        <h1>📦 My Orders</h1>
        <p>Track your plant deliveries</p>
      </div>


      {/* ========= FILTER ========= */}
      <div className="orders-wrapper">

        <div className="orders-filter">
          {["All","Pending","Processing","Shipped","Delivered"]
          .map(status=>(
            <button
              key={status}
              className={`filter-btn ${
                filterStatus===status?"active":""
              }`}
              onClick={()=>setFilterStatus(status)}
            >
              {status}
            </button>
          ))}
        </div>


        {/* ========= ORDER CARDS ========= */}
        {filteredOrders.length>0 ? (

          <div className="orders-grid">

            {filteredOrders.map(order=>(
              <div
                key={order._id}
                className="order-card"
                onClick={()=>setSelectedOrder(order)}
              >

                <h3>
                  Order #
                  {order.orderId ||
                  order._id.substring(0,6)}
                </h3>

                <p>
                  {new Date(order.createdAt)
                  .toLocaleDateString()}
                </p>

                <span
                  className={`order-status ${getStatusColor(order.status)}`}
                >
                  {order.status}
                </span>

                <h4>₹{order.total}</h4>

              </div>
            ))}

          </div>

        ):(
          <div className="empty-state">
            <h2>No Orders Yet</h2>
            <button
              onClick={()=>navigate("/client/shop")}
            >
              Start Shopping
            </button>
          </div>
        )}

      </div>


      {/* ========= MODAL ========= */}
      {selectedOrder && (
        <div
          className="orders-modal"
          onClick={()=>setSelectedOrder(null)}
        >

          <div
            className="modal-box"
            onClick={(e)=>e.stopPropagation()}
          >

            <h2>Order Details</h2>

            {selectedOrder.items?.map((item,i)=>(
              <div key={i} className="modal-item">
                <span>{item.name}</span>
                <span>x{item.quantity}</span>
                <span>₹{item.price}</span>
              </div>
            ))}

            <h3>Total ₹{selectedOrder.total}</h3>

            {selectedOrder.status!=="Delivered" &&
             selectedOrder.status!=="Cancelled" && (

              <button
                className="cancel-btn"
                onClick={()=>handleCancelOrder(selectedOrder._id)}
              >
                Cancel Order
              </button>
            )}

            <button
              className="close-btn"
              onClick={()=>setSelectedOrder(null)}
            >
              Close
            </button>

          </div>

        </div>
      )}


      {/* ========= FOOTER ========= */}
      <footer className="new-footer">
        🌿 Green Leaf Nursery © 2024 | All Rights Reserved
      </footer>

    </div>
  );
}

export default ClientOrders;