import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAllPlants } from "../api/plantApi";
import { getCategories } from "../api/categoryApi";
import { addToWishlist } from "../api/clientApi";
import "../styles/clientShop.css";

function ClientPlantShop() {

const navigate = useNavigate();

const [plants,setPlants]=useState([]);
const [categories,setCategories]=useState([]);
const [selectedCategory,setSelectedCategory]=useState("All");
const [searchTerm,setSearchTerm]=useState("");
const [cart,setCart]=useState(
JSON.parse(localStorage.getItem("cart")) || []
);
const [showCart,setShowCart]=useState(false);
const [loading,setLoading]=useState(true);

useEffect(()=>{
 fetchData();
},[]);

const fetchData = async()=>{
 const [p,c]=await Promise.all([
  getAllPlants(),
  getCategories()
 ]);
 setPlants(p.data);
 setCategories(c.data);
 setLoading(false);
};

/* ================= CART ================= */

const addToCart=(plant)=>{
 const exist=cart.find(i=>i._id===plant._id);

 let updated;

 if(exist){
  updated=cart.map(i=>
   i._id===plant._id
   ?{...i,quantity:i.quantity+1}
   :i
  );
 }else{
  updated=[...cart,{...plant,quantity:1}];
 }

 setCart(updated);
 localStorage.setItem("cart",JSON.stringify(updated));
};

const removeFromCart=(id)=>{
 const updated=cart.filter(i=>i._id!==id);
 setCart(updated);
 localStorage.setItem("cart",JSON.stringify(updated));
};

const totalItems=cart.reduce((s,i)=>s+i.quantity,0);
const totalPrice=cart.reduce(
 (s,i)=>s+i.price*i.quantity,0
);

/* ================= FILTER ================= */

const filteredPlants=plants.filter(p=>
 (selectedCategory==="All" ||
  p.category===selectedCategory) &&
 p.name.toLowerCase()
 .includes(searchTerm.toLowerCase())
);

if(loading)
 return <div className="client-loading">🌱 Loading...</div>;

return(
<div className="client-shop-container">

{/* ================= NAVBAR ================= */}

<nav className="new-navbar">
<div className="nav-container">

<div className="logo">🌿 GreenLeaf</div>

<ul className="menu">
<li onClick={()=>navigate("/client")}>Home</li>
<li className="active">Shop</li>
<li onClick={()=>navigate("/client/orders")}>Orders</li>
<li onClick={()=>navigate("/client/wishlist")}>Wishlist</li>
<li onClick={()=>navigate("/client/feedback")}>Feedback</li>
</ul>

<button
className="cart-button"
onClick={()=>setShowCart(!showCart)}
>
🛒 {totalItems}
</button>

</div>
</nav>


{/* ================= SHOP ================= */}

<div className="client-shop-wrapper">

{/* ===== SIDEBAR ===== */}
<aside className="client-sidebar">

<h3>🔍 Search</h3>
<input
type="text"
placeholder="Search plant..."
value={searchTerm}
onChange={e=>setSearchTerm(e.target.value)}
/>

<h3>📂 Category</h3>

<button
className={`category-btn ${
selectedCategory==="All"?"active":""}`}
onClick={()=>setSelectedCategory("All")}
>
All
</button>

{categories.map(cat=>(
<button
key={cat._id}
className={`category-btn ${
selectedCategory===cat.name?"active":""}`}
onClick={()=>setSelectedCategory(cat.name)}
>
{cat.name}
</button>
))}

</aside>


{/* ===== PRODUCTS ===== */}
<div className="client-main-content">

<h2>Plants ({filteredPlants.length})</h2>

<div className="plants-grid">

{filteredPlants.map(plant=>(

<div key={plant._id} className="plant-card">

<div className="plant-image-wrapper">

<img
src={`http://localhost:5000${plant.image}`}
alt={plant.name}
className="plant-image"
/>

<button
className="wishlist-btn"
onClick={()=>addToWishlist({
plantId:plant._id,
plantName:plant.name,
plantPrice:plant.price,
plantImage:plant.image
})}
>
❤️
</button>

</div>

<div className="plant-content">

<h3>{plant.name}</h3>
<p className="plant-category">
{plant.category}
</p>

<div className="plant-footer">
<span className="plant-price">
₹{plant.price}
</span>

<button
className="add-to-cart-btn"
onClick={()=>addToCart(plant)}
>
Add
</button>

</div>

</div>
</div>

))}

</div>
</div>
</div>


{/* ================= CART ================= */}

{showCart &&(
<div className="client-cart-sidebar">

<div className="cart-header">
<h3>🛒 Cart</h3>
<button onClick={()=>setShowCart(false)}>✕</button>
</div>

<div className="cart-items">

{cart.map(item=>(
<div key={item._id} className="cart-item">

<img
src={`http://localhost:5000${item.image}`}
alt=""
/>

<div>
<h4>{item.name}</h4>
<p>₹{item.price}</p>

<button
onClick={()=>removeFromCart(item._id)}
>
Remove
</button>

</div>

</div>
))}

</div>

<div className="cart-summary">
<h3>Total ₹{totalPrice}</h3>

<button
className="checkout-btn"
onClick={()=>navigate("/client/checkout")}
>
Checkout
</button>
</div>

</div>
)}


{/* ================= FOOTER ================= */}

<footer className="new-footer">
🌿 Green Leaf Nursery © 2024 | All Rights Reserved
</footer>

</div>
);
}

export default ClientPlantShop;