import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getWishlist, removeFromWishlist } from "../api/clientApi";
import "../styles/clientWishlist.css";

function ClientWishlist() {

  const navigate = useNavigate();

  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  const customerEmail =
    localStorage.getItem("userEmail") || "customer@example.com";

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      const res = await getWishlist(customerEmail);
      setWishlist(res.data || []);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (id) => {
    await removeFromWishlist(id);
    setWishlist(wishlist.filter(i => i._id !== id));
  };

  const moveToCart = (item) => {

    const cartItem = {
      _id: item.plantId || item._id,
      name: item.plantName,
      price: item.plantPrice,
      image: item.plantImage,
      quantity: 1
    };

    const exist = cart.find(c => c._id === cartItem._id);

    let updated;

    if (exist) {
      updated = cart.map(c =>
        c._id === cartItem._id
          ? { ...c, quantity: c.quantity + 1 }
          : c
      );
    } else {
      updated = [...cart, cartItem];
    }

    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
    alert("✅ Added to cart");
  };

  if (loading)
    return <div className="wishlist-loading">Loading...</div>;

  return (
    <div className="wishlist-page">

      {/* ========= SAME NAVBAR ========= */}
      <nav className="new-navbar">
        <div className="nav-container">

          <div className="logo">🌿 GreenLeaf</div>

          <ul className="menu">
            <li onClick={()=>navigate("/client")}>Home</li>
            <li onClick={()=>navigate("/client/shop")}>Shop</li>
            <li onClick={()=>navigate("/client/orders")}>Orders</li>
            <li className="active">Wishlist</li>
            <li onClick={()=>navigate("/client/feedback")}>Feedback</li>
          </ul>

          <button
            className="cart-button"
            onClick={()=>navigate("/client/shop")}
          >
            🛒 {cart.length}
          </button>

        </div>
      </nav>


      {/* ========= HEADER ========= */}
      <div className="wishlist-header-new">
        <h1>❤️ My Wishlist</h1>
        <p>Your saved favorite plants</p>
      </div>


      {/* ========= CONTENT ========= */}
      <div className="wishlist-wrapper">

        {wishlist.length > 0 ? (

          <div className="wishlist-grid">

            {wishlist.map(item => (

              <div key={item._id} className="wishlist-card">

                <div className="wishlist-image-wrapper">

                  <img
                    src={`http://localhost:5000${item.plantImage}`}
                    alt={item.plantName}
                  />

                  <button
                    className="remove-btn"
                    onClick={()=>handleRemove(item._id)}
                  >
                    ✕
                  </button>

                </div>

                <div className="wishlist-content">
                  <h3>{item.plantName}</h3>
                  <p className="price">₹{item.plantPrice}</p>

                  <button
                    className="move-cart-btn"
                    onClick={()=>moveToCart(item)}
                  >
                    🛒 Move To Cart
                  </button>
                </div>

              </div>

            ))}

          </div>

        ) : (

          <div className="empty-state">
            <h2>💔 Wishlist Empty</h2>
            <p>Add plants you love here</p>

            <button
              onClick={()=>navigate("/client/shop")}
            >
              Continue Shopping
            </button>
          </div>

        )}

      </div>


      {/* ========= SAME FOOTER ========= */}
      <footer className="new-footer">
        🌿 Green Leaf Nursery © 2024 | All Rights Reserved
      </footer>

    </div>
  );
}

export default ClientWishlist;