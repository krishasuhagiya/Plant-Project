import React, { useState, useEffect } from "react";
import { getAllWishlist, removeFromWishlist } from "../api/clientApi";
import "../styles/admin.css";

function AdminWishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      const res = await getAllWishlist();
      setWishlist(res.data);
    } catch (err) {
      console.error("Error fetching wishlist:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (id) => {
    try {
      await removeFromWishlist(id);
      setWishlist(wishlist.filter((item) => item._id !== id));
    } catch (err) {
      console.error("Error removing from wishlist:", err);
    }
  };

  if (loading) {
    return <div style={{ padding: "20px" }}>Loading wishlist...</div>;
  }

  return (
    <div className="admin-section">
      <h1>❤️ Customer Wishlist ({wishlist.length})</h1>

      {wishlist.length > 0 ? (
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Customer Email</th>
                <th>Plant Name</th>
                <th>Price</th>
                <th>Added Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {wishlist.map((item) => (
                <tr key={item._id}>
                  <td>{item.customerEmail}</td>
                  <td>{item.plantName}</td>
                  <td>₹{item.plantPrice}</td>
                  <td>{new Date(item.addedAt).toLocaleDateString()}</td>
                  <td>
                    <button
                      className="btn-delete"
                      onClick={() => handleRemove(item._id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <p>No wishlist items yet</p>
        </div>
      )}
    </div>
  );
}

export default AdminWishlist;
