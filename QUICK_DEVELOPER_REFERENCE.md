# 🚀 Quick Developer Reference

---

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14+)
- MongoDB (running on localhost:27017)
- npm or yarn

### Installation Steps
```bash
# 1. Install dependencies
npm install

# 2. Install backend dependencies
cd backend
npm install
cd ..

# 3. Start backend
cd backend
npm start
# Backend runs on http://localhost:5000

# 4. Start frontend (new terminal)
npm start
# Frontend runs on http://localhost:3000
```

---

## 🗂️ Project Structure

```
admin/
├── backend/
│   ├── server.js          (Express app, all APIs)
│   ├── package.json
│   └── uploads/           (For images)
│
├── public/
│   ├── index.html
│   └── manifest.json
│
├── src/
│   ├── components/        (React components)
│   │   ├── Client/        (Customer pages)
│   │   ├── Admin/         (Admin pages)
│   │   └── Auth/          (Login, Register)
│   │
│   ├── styles/            (CSS files)
│   │   ├── admin.css
│   │   ├── clientXXX.css
│   │   └── ...
│   │
│   ├── api/               (API calls)
│   │   ├── clientApi.js   (Customer endpoints)
│   │   ├── plantApi.js
│   │   ├── categoryApi.js
│   │   └── ...
│   │
│   ├── App.js             (Main routing)
│   └── index.js
│
├── package.json           (Frontend dependencies)
└── README.md
```

---

## 🔌 API Endpoints Reference

### Base URL: http://localhost:5000

### Feedback API
```javascript
// Get all feedback
GET /api/feedback

// Submit feedback
POST /api/feedback
Body: { name, email, phone, message, rating }

// Update feedback
PUT /api/feedback/:id
Body: { status }

// Delete feedback
DELETE /api/feedback/:id
```

### Wishlist API
```javascript
// Get all wishlist items
GET /api/wishlist

// Get customer wishlist
GET /api/wishlist/:email

// Add to wishlist
POST /api/wishlist
Body: { customerEmail, plantId, plantName, plantPrice, plantImage }

// Remove from wishlist
DELETE /api/wishlist/:id
```

### Orders API
```javascript
// Get all orders
GET /api/orders

// Get customer orders
GET /api/orders/:email

// Place order
POST /api/orders
Body: { customerName, email, phone, items, subtotal, delivery, tax, total, shippingAddress, paymentMethod }

// Update order status
PUT /api/orders/:id
Body: { status }

// Cancel order
DELETE /api/orders/:id
```

### Existing APIs
```javascript
// Plants
GET /api/plants
GET /api/plants/:id
POST /api/plants
PUT /api/plants/:id
DELETE /api/plants/:id

// Categories
GET /api/categories
POST /api/categories
PUT /api/categories/:id
DELETE /api/categories/:id

// Stock
GET /api/stock
PUT /api/stock/:id
```

---

## 📝 Component Usage

### ClientPlantShop.js
```javascript
import ClientPlantShop from "./components/ClientPlantShop";

// Uses:
// - useState for cart management
// - useNavigate for routing
// - clientApi.js for API calls
// - localStorage for cart persistence

// Key Functions:
// - addToCart(plant) - Add plant to cart
// - removeFromCart(index) - Remove from cart
// - updateQuantity(index, quantity) - Update quantity
// - addToWish(plant) - Add to wishlist
// - handleCheckout() - Navigate to checkout
```

### ClientCheckout.js
```javascript
import ClientCheckout from "./components/ClientCheckout";

// Uses:
// - Form handling with useState
// - localStorage for cart retrieval
// - clientApi.js for order placement
// - useNavigate for redirect

// Key Functions:
// - handleChange(e) - Update form fields
// - handlePaymentChange(e) - Update payment method
// - placeOrder() - Submit order
```

### AdminAllOrders.js
```javascript
import AdminAllOrders from "./components/AdminAllOrders";

// Uses:
// - clientApi.js to fetch orders
// - Modal for order details
// - Status filtering
// - Order updates

// Key Functions:
// - filterByStatus(status) - Filter orders
// - updateStatus(orderId, newStatus) - Update status
// - cancelOrder(orderId) - Cancel order
// - viewOrderDetails(order) - Show modal
```

---

## 🎨 CSS Classes Reference

### Admin Theme Colors
```css
/* Primary Colors */
#5F8D6E  /* Primary Green */
#EAF4EC  /* Light Green background */
#1F2933  /* Dark text */
#374151  /* Medium text */
#6B7280  /* Light text */
#9CA3AF  /* Lighter text */

/* Status Colors */
#FEF3E2  /* Pending - Orange background */
#E0E7FF  /* Processing - Blue background */
#DBEAFE  /* Shipped - Light blue */
#DCFCE7  /* Delivered - Green background */
#FEE2E2  /* Cancelled - Red background */
```

### Common Classes
```css
/* Buttons */
.action-btn           /* Base button */
.action-btn.view      /* View button (green) */
.action-btn.edit      /* Edit button (orange) */
.action-btn.delete    /* Delete button (red) */

/* Tables */
.admin-table          /* Main table */
.admin-table th       /* Table headers */
.admin-table td       /* Table cells */
.admin-table tbody tr:hover  /* Row hover */

/* Status Badges */
.status-badge         /* Base badge */
.status-badge.pending
.status-badge.processing
.status-badge.shipped
.status-badge.delivered
.status-badge.cancelled

/* Sections */
.admin-section        /* Main container */
.admin-table-wrapper  /* Table wrapper */
.empty-state          /* Empty state message */
.modal-overlay        /* Modal background */
.modal-content        /* Modal box */
```

---

## 🔐 Authentication & Protected Routes

### Login Flow
```javascript
// 1. User logs in at /login
// 2. Credentials validated
// 3. Token stored in localStorage
// 4. Redirected to /admin
// 5. ProtectedRoute checks token
// 6. If valid, access granted
// 7. If invalid, redirected to /login
```

### Protected Route Component
```javascript
<ProtectedRoute>
  <AdminLayout>
    {/* Protected components */}
  </AdminLayout>
</ProtectedRoute>
```

---

## 💾 State Management

### Using React Hooks
```javascript
// Cart state
const [cart, setCart] = useState(() => {
  const savedCart = localStorage.getItem("cart");
  return savedCart ? JSON.parse(savedCart) : [];
});

// Form state
const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  message: "",
  rating: ""
});

// Modal state
const [selectedItem, setSelectedItem] = useState(null);
const [showModal, setShowModal] = useState(false);

// Filter state
const [selectedStatus, setSelectedStatus] = useState("all");
```

### localStorage Usage
```javascript
// Save cart
localStorage.setItem("cart", JSON.stringify(cart));

// Get cart
const cart = JSON.parse(localStorage.getItem("cart")) || [];

// Clear cart
localStorage.removeItem("cart");

// Save token
localStorage.setItem("token", token);

// Get token
const token = localStorage.getItem("token");
```

---

## 📡 API Call Examples

### Using clientApi.js
```javascript
import { 
  submitFeedback,
  addToWishlist,
  placeOrder,
  getAllOrders,
  updateOrderStatus
} from "../api/clientApi";

// Submit feedback
await submitFeedback({
  name: "John",
  email: "john@example.com",
  phone: "1234567890",
  message: "Great plants!",
  rating: 5
});

// Add to wishlist
await addToWishlist({
  customerEmail: "john@example.com",
  plantId: "1",
  plantName: "Rose",
  plantPrice: 299,
  plantImage: "/images/rose.jpg"
});

// Place order
await placeOrder({
  customerName: "John Doe",
  email: "john@example.com",
  phone: "1234567890",
  items: [...cartItems],
  subtotal: 1000,
  delivery: 50,
  tax: 150,
  total: 1200,
  shippingAddress: { address, city, zip },
  paymentMethod: "COD"
});

// Get all orders
const orders = await getAllOrders();

// Update order status
await updateOrderStatus(orderId, { status: "Shipped" });
```

---

## 🐛 Common Issues & Solutions

### Issue: Cart not persisting
**Solution:** Check localStorage in DevTools > Application > Local Storage
```javascript
// Check if cart is being saved
console.log(localStorage.getItem("cart"));
```

### Issue: API not responding
**Solution:** Verify backend is running
```bash
# Check if backend is running on port 5000
netstat -ano | findstr :5000
```

### Issue: Images not loading
**Solution:** Ensure images are in `/backend/uploads/`
```
✅ Correct: http://localhost:5000/uploads/plant.jpg
❌ Wrong: http://localhost:3000/uploads/plant.jpg
```

### Issue: Modal not showing
**Solution:** Check z-index and modal state
```css
.modal-overlay {
  z-index: 2000;  /* Should be high */
}
```

### Issue: Sidebar menu collapsed
**Solution:** Check collapsed state in Header
```javascript
<Header toggleSidebar={() => setCollapsed(!collapsed)} />
```

---

## 🧪 Testing Checklist

### Client Features
- [ ] Add plant to cart
- [ ] Remove plant from cart
- [ ] Add plant to wishlist
- [ ] Submit feedback with rating
- [ ] Proceed to checkout
- [ ] Place order successfully
- [ ] View orders
- [ ] Filter orders by status
- [ ] Cancel order
- [ ] Cart persists on refresh

### Admin Features
- [ ] Login to admin
- [ ] View customer feedback
- [ ] View customer wishlist
- [ ] View customer orders
- [ ] Filter orders by status
- [ ] Update order status
- [ ] Cancel customer order
- [ ] Modal displays correctly
- [ ] Sidebar menu works
- [ ] Responsive on mobile

---

## 📊 Database Collections

```javascript
// Feedback Collection
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  message: String,
  rating: Number,
  status: String,
  createdAt: Date,
  updatedAt: Date
}

// Wishlist Collection
{
  _id: ObjectId,
  customerEmail: String,
  plantId: String,
  plantName: String,
  plantPrice: Number,
  plantImage: String,
  addedAt: Date,
  createdAt: Date,
  updatedAt: Date
}

// Orders Collection
{
  _id: ObjectId,
  orderId: String,
  customerName: String,
  customerEmail: String,
  customerPhone: String,
  items: Array,
  subtotal: Number,
  delivery: Number,
  tax: Number,
  total: Number,
  shippingAddress: Object,
  status: String,
  paymentMethod: String,
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🚀 Performance Tips

1. **Lazy Load Images**
   - Use image optimization libraries
   - Compress images before upload

2. **API Optimization**
   - Cache frequently used data
   - Limit API calls with debouncing
   - Use pagination for large datasets

3. **Component Optimization**
   - Use React.memo for non-changing components
   - Implement useCallback for functions
   - Use useReducer for complex state

4. **CSS Optimization**
   - Minimize CSS files
   - Use CSS variables for themes
   - Remove unused styles

---

## 📚 Documentation Files

- **FEATURES_SUMMARY.md** - Complete feature list
- **NAVIGATION_GUIDE.md** - How to navigate the app
- **QUICK_DEVELOPER_REFERENCE.md** - This file
- **COMPLETE_FEATURES.md** - Feature checklist

---

**Last Updated:** January 18, 2026
**Version:** 2.0
**Status:** ✅ Production Ready
