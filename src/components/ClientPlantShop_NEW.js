import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAllPlants } from "../api/plantApi";
import { getCategories } from "../api/categoryApi";
import { addToWishlist } from "../api/clientApi";
import "../styles/clientShop.css";

function ClientPlantShop() {
  const navigate = useNavigate();
  const [plants, setPlants] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [sortBy, setSortBy] = useState("name");
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [showCart, setShowCart] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userEmail] = useState(() => {
    return localStorage.getItem("userEmail") || "customer@example.com";
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [plantsRes, categoriesRes] = await Promise.all([
        getAllPlants(),
        getCategories()
      ]);
      setPlants(plantsRes.data);
      setCategories(categoriesRes.data);
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  const filteredAndSortedPlants = plants
    .filter((plant) => {
      const matchCategory =
        selectedCategory === "All" || plant.category === selectedCategory;
      const matchSearch = plant.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchPrice = plant.price >= priceRange[0] && plant.price <= priceRange[1];
      return matchCategory && matchSearch && matchPrice;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "name":
          return a.name.localeCompare(b.name);
        case "newest":
          return new Date(b.createdAt) - new Date(a.createdAt);
        default:
          return 0;
      }
    });

  const addToCart = (plant) => {
    const existingItem = cart.find((item) => item._id === plant._id);
    let updatedCart;
    if (existingItem) {
      updatedCart = cart.map((item) =>
        item._id === plant._id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [...cart, { ...plant, quantity: 1 }];
    }
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    alert("✅ Added to cart!");
  };

  const addToWish = async (plant) => {
    try {
      await addToWishlist({
        customerEmail: userEmail,
        plantId: plant._id,
        plantName: plant.name,
        plantPrice: plant.price,
        plantImage: plant.image
      });
      alert("✅ Added to wishlist!");
    } catch (err) {
      console.error("Error adding to wishlist:", err);
      alert("❌ Error adding to wishlist");
    }
  };

  const removeFromCart = (plantId) => {
    const updatedCart = cart.filter((item) => item._id !== plantId);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const updateQuantity = (plantId, quantity) => {
    let updatedCart;
    if (quantity <= 0) {
      updatedCart = cart.filter((item) => item._id !== plantId);
    } else {
      updatedCart = cart.map((item) =>
        item._id === plantId ? { ...item, quantity } : item
      );
    }
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (loading) {
    return <div className="client-loading">🌱 Loading plants...</div>;
  }

  return (
    <div className="client-shop-container">
      {/* Header */}
      <div className="client-header">
        <div className="client-header-content">
          <h1>🌿 Green Leaf Nursery</h1>
          <p>Your One-Stop Shop for Beautiful Plants</p>
        </div>
        <button
          className={`cart-btn ${showCart ? "active" : ""}`}
          onClick={() => setShowCart(!showCart)}
        >
          🛒 Cart ({totalItems})
        </button>
      </div>

      <div className="client-shop-wrapper">
        {/* Sidebar - Filters */}
        <aside className="client-sidebar">
          {/* Search Box */}
          <div className="filter-section">
            <h3>🔍 Search</h3>
            <div className="search-box">
              <input
                type="text"
                placeholder="Search plants..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Categories */}
          <div className="filter-section">
            <h3>📂 Categories</h3>
            <div className="category-list">
              <button
                className={`category-btn ${selectedCategory === "All" ? "active" : ""}`}
                onClick={() => setSelectedCategory("All")}
              >
                ✓ All Plants ({plants.length})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat._id}
                  className={`category-btn ${
                    selectedCategory === cat.name ? "active" : ""
                  }`}
                  onClick={() => setSelectedCategory(cat.name)}
                >
                  ✓ {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="filter-section">
            <h3>💰 Price Range</h3>
            <div className="price-range">
              <input
                type="range"
                min="0"
                max="10000"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
              />
              <input
                type="range"
                min="0"
                max="10000"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
              />
              <p>₹{priceRange[0]} - ₹{priceRange[1]}</p>
            </div>
          </div>

          {/* Sort */}
          <div className="filter-section">
            <h3>⬇️ Sort By</h3>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="sort-select">
              <option value="name">Name (A-Z)</option>
              <option value="price-low">Price (Low to High)</option>
              <option value="price-high">Price (High to Low)</option>
              <option value="newest">Newest First</option>
            </select>
          </div>
        </aside>

        {/* Main Content */}
        <div className="client-main-content">
          {/* Results Header */}
          <div className="results-header">
            <h2>🌱 Plants ({filteredAndSortedPlants.length})</h2>
            <p className="results-info">
              Showing results for {selectedCategory !== "All" && `${selectedCategory} - `}
              ₹{priceRange[0]} to ₹{priceRange[1]}
            </p>
          </div>

          {/* Plants Grid */}
          {filteredAndSortedPlants.length > 0 ? (
            <div className="plants-grid">
              {filteredAndSortedPlants.map((plant) => (
                <div key={plant._id} className="plant-card">
                  <div className="plant-image-wrapper">
                    <img
                      src={`http://localhost:5000${plant.image}`}
                      alt={plant.name}
                      className="plant-image"
                    />
                    <button
                      className="wishlist-btn"
                      onClick={() => addToWish(plant)}
                      title="Add to wishlist"
                    >
                      ❤️
                    </button>
                    <div className="plant-overlay">
                      <button
                        className="quick-view-btn"
                        onClick={() => alert(`${plant.name}\n\n${plant.description}\n\nPrice: ₹${plant.price}`)}
                      >
                        👁️ Quick View
                      </button>
                    </div>
                  </div>

                  <div className="plant-content">
                    <h3>{plant.name}</h3>
                    <p className="plant-category">{plant.category}</p>
                    <p className="plant-description">{plant.description}</p>

                    <div className="plant-footer">
                      <span className="plant-price">₹{plant.price}</span>
                      <button
                        className="add-to-cart-btn"
                        onClick={() => addToCart(plant)}
                      >
                        🛒 Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <div className="empty-icon">🌱</div>
              <h3>No plants found</h3>
              <p>Try adjusting your filters or search term</p>
            </div>
          )}
        </div>

        {/* Cart Sidebar */}
        {showCart && (
          <aside className="client-cart-sidebar">
            <div className="cart-header">
              <h3>🛒 Your Cart</h3>
              <button
                className="close-cart"
                onClick={() => setShowCart(false)}
              >
                ✕
              </button>
            </div>

            {cart.length > 0 ? (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div key={item._id} className="cart-item">
                      <img
                        src={`http://localhost:5000${item.image}`}
                        alt={item.name}
                        className="cart-item-image"
                      />
                      <div className="cart-item-content">
                        <h4>{item.name}</h4>
                        <p className="cart-item-price">₹{item.price}</p>

                        <div className="quantity-control">
                          <button
                            onClick={() =>
                              updateQuantity(item._id, item.quantity - 1)
                            }
                          >
                            -
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            onClick={() =>
                              updateQuantity(item._id, item.quantity + 1)
                            }
                          >
                            +
                          </button>
                        </div>

                        <p className="cart-item-total">
                          Subtotal: ₹{(item.price * item.quantity).toFixed(2)}
                        </p>

                        <button
                          className="remove-btn"
                          onClick={() => removeFromCart(item._id)}
                        >
                          🗑️ Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div className="summary-row">
                    <span>Total Items:</span>
                    <span>{totalItems}</span>
                  </div>
                  <div className="summary-row total">
                    <span>Grand Total:</span>
                    <span>₹{totalPrice.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  className="checkout-btn"
                  onClick={() => {
                    setShowCart(false);
                    navigate("/client/checkout");
                  }}
                >
                  ✅ Proceed to Checkout
                </button>
              </>
            ) : (
              <div className="empty-cart">
                <div className="empty-icon">🛒</div>
                <p>Your cart is empty</p>
              </div>
            )}
          </aside>
        )}
      </div>
    </div>
  );
}

export default ClientPlantShop;
