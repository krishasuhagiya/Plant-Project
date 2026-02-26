# 🌿 Green Leaf Nursery - Client Panel

## Overview
A fully responsive and attractive client-side shopping panel for the Green Leaf Nursery plant e-commerce application.

## 🎯 Features

### 1. **Client Dashboard (Home Page)**
- **Route:** `/client`
- Modern hero section with CTA button
- Browse categories section
- Featured plants showcase
- Key features highlight (Fast Delivery, Quality Plants, Expert Support, Easy Returns)
- Responsive footer with store information

### 2. **Plant Shop Page**
- **Route:** `/client/shop`
- **Sidebar Features:**
  - Search bar to filter plants in real-time
  - Category filter (All Plants or specific categories)
  - Active category highlighting
  
- **Main Content:**
  - Grid layout of plant cards
  - Each plant card displays:
    - Plant image with zoom effect on hover
    - Category badge
    - Plant name
    - Plant type
    - Description
    - Sunlight & watering requirements
    - Price and stock status
    - "Add to Cart" button (disabled if out of stock)
  
- **Shopping Cart:**
  - Toggle between shop and cart view
  - View all items in cart
  - Quantity controls (increase/decrease)
  - Remove items
  - Order summary with:
    - Subtotal
    - Delivery charges (₹50)
    - Tax calculation (5%)
    - Total amount
  - Proceed to Checkout button

### 3. **Orders Management Page**
- **Route:** `/client/orders`
- **Filter Options:**
  - All Orders
  - Pending
  - Processing
  - Shipped
  - Delivered
  - Cancelled

- **Order Cards Display:**
  - Order ID
  - Order date
  - Status badge (color-coded)
  - Item count
  - Total amount
  - Preview of items
  - View Details button

- **Order Details Modal:**
  - Complete order information
  - Status timeline visualization
  - Items list with quantities and prices
  - Shipping address
  - Price breakdown
  - Cancel order option (if not delivered)
  - Responsive modal design

## 🎨 Design Features

### Color Scheme
- **Primary Green:** #2ecc71 (Shop & Dashboard)
- **Primary Blue:** #3498db (Orders)
- **Backgrounds:** Gradient backgrounds for visual appeal
- **Status Colors:**
  - Pending: Yellow (#fff3cd)
  - Processing: Blue (#cce5ff)
  - Shipped: Cyan (#d1ecf1)
  - Delivered: Green (#d4edda)
  - Cancelled: Red (#f8d7da)

### Responsive Design
- **Desktop:** Full-width layouts with optimal spacing
- **Tablet:** Adjusted grid columns and sidebar behavior
- **Mobile:** Single column layouts, simplified navigation, touch-friendly buttons

### Interactive Elements
- Hover effects on cards (scale, shadow, transform)
- Smooth transitions on all interactive elements
- Floating animation on hero section
- Active state styling for filters and categories

## 📱 Responsive Breakpoints
- **Desktop:** 1024px and above (full featured layout)
- **Tablet:** 768px - 1024px (adjusted grid columns)
- **Mobile:** Below 480px (optimized mobile experience)

## 🔗 API Integration

### Fetch Endpoints Used
1. **Plants API:** `GET /api/plants`
2. **Categories API:** `GET /api/categories`

### Data Handling
- Plant images served from: `http://localhost:5000/uploads/`
- Category images served from: `http://localhost:5000/uploads/`
- Orders stored in localStorage for demo purposes

## 💾 Data Structure

### Plant Object
```javascript
{
  _id: string,
  name: string,
  category: string,
  price: number,
  stock: number,
  description: string,
  plantType: string,
  sunlight: string,
  watering: string,
  image: string (url path)
}
```

### Category Object
```javascript
{
  _id: string,
  name: string,
  status: string,
  image: string (url path)
}
```

### Order Object
```javascript
{
  id: string,
  date: string (ISO format),
  status: string,
  items: Array<{name, quantity, price}>,
  total: number,
  shippingAddress: {
    name: string,
    address: string,
    city: string,
    zip: string,
    phone: string
  }
}
```

## 🚀 How to Access

### Client Pages
1. **Dashboard:** http://localhost:3000/client
2. **Shop:** http://localhost:3000/client/shop
3. **Orders:** http://localhost:3000/client/orders

### Demo Data
- Sample orders are automatically loaded into localStorage on first run
- 5 demo orders with different statuses for testing

## 🎁 Features Implemented

✅ Beautiful plant cards with hover effects
✅ Real-time search and category filtering
✅ Interactive shopping cart with quantity management
✅ Order tracking with status visualization
✅ Complete order details modal
✅ Responsive design for all devices
✅ Professional color scheme and typography
✅ Smooth animations and transitions
✅ Empty states with helpful messaging
✅ Loading states for better UX
✅ Price calculations with tax and delivery
✅ Order cancellation functionality
✅ Mobile-optimized navigation
✅ Accessible color contrast ratios

## 📦 Components Created

1. **ClientDashboard.js** - Home page with navigation
2. **ClientPlantShop.js** - Shopping interface with cart
3. **ClientOrders.js** - Order management and tracking
4. **clientDashboard.css** - Dashboard styles
5. **clientShop.css** - Shop page styles
6. **clientOrders.css** - Orders page styles
7. **demoData.js** - Sample order data

## 🔧 Technologies Used
- React.js
- React Router DOM
- Axios for API calls
- CSS3 for styling
- LocalStorage for demo data

## 📝 Notes
- The application is fully responsive and tested on desktop, tablet, and mobile views
- All images are loaded from the backend uploads folder
- Cart data is temporary (stored only in component state)
- Orders are initialized from localStorage for demo purposes
- The design follows modern UI/UX best practices
