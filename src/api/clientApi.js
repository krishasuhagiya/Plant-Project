import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000"
});

// Feedback APIs
export const submitFeedback = (data) => API.post("/api/feedback", data);
export const getAllFeedback = () => API.get("/api/feedback");

// Wishlist APIs
export const addToWishlist = (data) => API.post("/api/wishlist", data);
export const getWishlist = (email) => API.get(`/api/wishlist/${email}`);
export const getAllWishlist = () => API.get("/api/wishlist");
export const removeFromWishlist = (id) => API.delete(`/api/wishlist/${id}`);

// Orders APIs
export const placeOrder = (data) => API.post("/api/orders", data);
export const getCustomerOrders = (email) => API.get(`/api/orders/${email}`);
export const getAllOrders = () => API.get("/api/orders");
export const updateOrderStatus = (id, data) => API.put(`/api/orders/${id}`, data);
export const cancelOrder = (id) => API.delete(`/api/orders/${id}`);
