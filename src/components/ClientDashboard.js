import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAllPlants } from "../api/plantApi";
import { getCategories } from "../api/categoryApi";
import "../styles/clientDashboard.css";

function ClientDashboard() {

  const navigate = useNavigate();

  const [plants, setPlants] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [plantsRes, catRes] = await Promise.all([
        getAllPlants(),
        getCategories()
      ]);

      setPlants(plantsRes.data.slice(0,8));
      setCategories(catRes.data);

    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (plant) => {

    const exist = cart.find(i => i._id === plant._id);

    let updated;

    if (exist) {
      updated = cart.map(i =>
        i._id === plant._id
          ? { ...i, quantity: i.quantity + 1 }
          : i
      );
    } else {
      updated = [...cart, { ...plant, quantity: 1 }];
    }

    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="client-dashboard">

      {/* ========= NEW NAVBAR ========= */}
      <nav className="new-navbar">
        <div className="nav-container">

          <div className="logo">
            🌿 GreenLeaf
          </div>

          <ul className="menu">
            <li onClick={()=>navigate("/client/shop")}>Shop</li>
            <li onClick={()=>navigate("/client/orders")}>Orders</li>
            <li onClick={()=>navigate("/client/wishlist")}>Wishlist</li>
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


      {/* ========= NEW HERO ========= */}
      <section className="new-hero">
        <h1>Bring Nature Into Your Life 🌱</h1>
        <p>Fresh Plants | Fast Delivery | Premium Quality</p>

        <button onClick={()=>navigate("/client/shop")}>
          Explore Plants
        </button>
      </section>


      {/* ========= OLD CATEGORY DESIGN ========= */}
      <section className="categories-section">
        <h2>Browse by Category</h2>

        <div className="categories-container">
          {categories.slice(0,4).map(cat => (
            <div
              key={cat._id}
              className="category-card"
              onClick={()=>navigate("/client/shop")}
            >
              <div className="category-image">
                <img
                  src={`http://localhost:5000${cat.image}`}
                  alt={cat.name}
                />
              </div>

              <h3>{cat.name}</h3>
              <p>Explore →</p>
            </div>
          ))}
        </div>
      </section>


      {/* ========= OLD FEATURED ========= */}
      <section className="featured-section">

        <h2>✨ Featured Plants</h2>

        <div className="featured-plants">
          {plants.map(plant => (

            <div key={plant._id} className="featured-plant-card">

              <div className="featured-image">
                <img
                  src={`http://localhost:5000${plant.image}`}
                  alt={plant.name}
                />
              </div>

              <h4>{plant.name}</h4>
              <p className="featured-category">
                {plant.category}
              </p>

              <p className="featured-price">
                ₹{plant.price}
              </p>

              <button
                className="featured-btn"
                onClick={()=>handleAddToCart(plant)}
              >
                Add To Cart
              </button>

            </div>

          ))}
        </div>

      </section>


      {/* ========= NEW SIMPLE FOOTER ========= */}
      <footer className="new-footer">
        🌿 Green Leaf Nursery © 2024 | All Rights Reserved
      </footer>

    </div>
  );
}

export default ClientDashboard;