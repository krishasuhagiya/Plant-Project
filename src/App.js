import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

/* GLOBAL STYLES */
import "./styles/clientGlobal.css";

/* AUTH */
import ProtectedRoute from "./components/protectedRoute";
import Login from "./components/Login";
import Register from "./components/Register";

/* COMMON LAYOUT */
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Footer from "./components/Footer";

/* MAIN PAGES */
import Dashboard from "./components/Dashboard";
import Products from "./components/Products";
import Categories from "./components/Categories";
import Stock from "./components/Stock";

/* ORDERS */
import Orders from "./components/Orders";
import OrderDetails from "./components/OrderDetails";

/* CUSTOMERS */
import Customers from "./components/Customers";
import CustomerDetails from "./components/CustomerDetails";

/* EXTRA PAGES */
import Reports from "./components/Reports";
import Feedback from "./components/Feedback";
import Offers from "./components/Offers";
import Settings from "./components/Settings";
import Profile from "./components/Profile";

/* CLIENT PAGES */
import ClientDashboard from "./components/ClientDashboard";
import ClientPlantShop from "./components/ClientPlantShop";
import ClientOrders from "./components/ClientOrders";
import ClientWishlist from "./components/ClientWishlist";
import ClientFeedback from "./components/ClientFeedback";
import ClientCheckout from "./components/ClientCheckout";

/* ADMIN - CLIENT DATA */
import AdminFeedback from "./components/AdminFeedback";
import AdminWishlist from "./components/AdminWishlist";
import AdminAllOrders from "./components/AdminAllOrders";

/* 🧱 ADMIN LAYOUT (Protected) */
function AdminLayout({ collapsed, setCollapsed }) {
  return (
    <>
      <Sidebar collapsed={collapsed} />
      <Header toggleSidebar={() => setCollapsed(!collapsed)} />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/stock" element={<Stock />} />

        <Route path="/orders" element={<Orders />} />
        <Route path="/order-details" element={<OrderDetails />} />

        <Route path="/customers" element={<Customers />} />
        <Route path="/customer-details" element={<CustomerDetails />} />

        <Route path="/reports" element={<Reports />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/profile" element={<Profile />} />

        {/* 💬 ADMIN - VIEW CLIENT DATA */}
        <Route path="/admin/customer-feedback" element={<AdminFeedback />} />
        <Route path="/admin/customer-wishlist" element={<AdminWishlist />} />
        <Route path="/admin/customer-orders" element={<AdminAllOrders />} />

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      <Footer />
    </>
  );
}

function App() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Router>
      <Routes>

        {/* 🔓 LOGIN & REGISTER PAGES (NO LAYOUT) */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 🌿 CLIENT PAGES (NO ADMIN LAYOUT) */}
        <Route path="/client" element={<ClientDashboard />} />
        <Route path="/client/shop" element={<ClientPlantShop />} />
        <Route path="/client/orders" element={<ClientOrders />} />
        <Route path="/client/wishlist" element={<ClientWishlist />} />
        <Route path="/client/feedback" element={<ClientFeedback />} />
        <Route path="/client/checkout" element={<ClientCheckout />} />

        {/* 🔐 PROTECTED ADMIN */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <AdminLayout
                collapsed={collapsed}
                setCollapsed={setCollapsed}
              />
            </ProtectedRoute>
          }
        />

      </Routes>
    </Router>
  );
}

export default App;
