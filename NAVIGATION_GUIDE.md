# 🌿 Complete Navigation & Usage Guide

---

## 🎯 CLIENT PANEL JOURNEY

```
┌─────────────────────────────────────────────────────────────┐
│                                                               │
│  🌿 GREEN LEAF CLIENT PANEL - CUSTOMER EXPERIENCE            │
│                                                               │
└─────────────────────────────────────────────────────────────┘

         ↓

    ┌──────────────────────┐
    │  DASHBOARD / HOME    │  🏠
    │  /client             │
    │                      │
    │ • Hero section       │
    │ • Featured plants    │
    │ • Categories         │
    │ • Navigation menu    │
    └──────────────────────┘
           ↓
           ├────────────────────────────────────────┐
           │                                        │
           ↓                                        ↓
    ┌──────────────┐                       ┌──────────────┐
    │ SHOP 🛒      │                       │ ORDERS 📦    │
    │ /client/shop │                       │ /client/orders│
    │              │                       │              │
    │ • Browse     │                       │ • View all   │
    │   plants     │                       │   orders     │
    │ • Search     │                       │ • Timeline   │
    │ • Filter by  │                       │ • Details    │
    │   category   │                       │ • Status     │
    │ • Add to     │                       │ • Cancel     │
    │   cart       │                       │              │
    │ • Add to     │                       └──────────────┘
    │   wishlist   │
    │ • Cart view  │
    └──────────────┘
           │
           ├─────────────────────────────────────────┐
           │                                         │
           ↓                                         ↓
    ┌──────────────┐                       ┌──────────────┐
    │ WISHLIST ❤️  │                       │ FEEDBACK 💬  │
    │ /client/     │                       │ /client/     │
    │ wishlist     │                       │ feedback     │
    │              │                       │              │
    │ • View       │                       │ • Form       │
    │   saved      │                       │ • 5-star     │
    │   plants     │                       │   rating     │
    │ • Remove     │                       │ • Submit     │
    │ • Move to    │                       │ • Success    │
    │   cart       │                       │   message    │
    └──────────────┘                       └──────────────┘
           │
           ↓
    ┌──────────────────┐
    │ CHECKOUT 🛒      │
    │ /client/checkout │
    │                  │
    │ • Billing form   │
    │ • Shipping addr  │
    │ • Payment method │
    │ • Order summary  │
    │ • Place order    │
    │ • Success ✅     │
    │ • Redirect to    │
    │   orders page    │
    └──────────────────┘
```

---

## 👨‍💼 ADMIN PANEL JOURNEY

```
┌─────────────────────────────────────────────────────────────┐
│                                                               │
│  🌿 GREEN LEAF ADMIN PANEL - MANAGEMENT DASHBOARD            │
│                                                               │
└─────────────────────────────────────────────────────────────┘

         ↓

    ┌──────────────────────┐
    │ ADMIN DASHBOARD      │  📊
    │ /admin               │
    │                      │
    │ • Stats cards        │
    │ • Quick access       │
    │ • Overview           │
    └──────────────────────┘
           ↓
           ├────────────────────────────────────────────────────┐
           │                                                    │
           ├────────────────┐                                   │
           │                │                                   │
           ↓                ↓                                   ↓
    ┌──────────────┐  ┌──────────────┐              ┌──────────────┐
    │ PRODUCTS 🌿  │  │ CATEGORIES   │              │ STOCK 📦     │
    │ /admin/      │  │ /admin/      │              │ /admin/      │
    │ products     │  │ categories   │              │ stock        │
    │              │  │              │              │              │
    │ • Add plant  │  │ • Add cat    │              │ • Track qty  │
    │ • Edit       │  │ • Edit       │              │ • Update qty │
    │ • Delete     │  │ • Delete     │              │ • Alerts     │
    │ • View all   │  │ • View all   │              │ • View all   │
    └──────────────┘  └──────────────┘              └──────────────┘
           │
           │
           ├────────────────────────────────────────────────────┐
           │                                                    │
           ├────────────────┐       ┌─────────────┐             │
           │                │       │             │             │
           ↓                ↓       ↓             ↓             ↓
    ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
    │ ORDERS 📦    │  │ CUSTOMERS 👥 │  │ FEEDBACK 💬  │  │ REPORTS 📈   │
    │ /admin/      │  │ /admin/      │  │ /admin/      │  │ /admin/      │
    │ orders       │  │ customers    │  │ feedback     │  │ reports      │
    │              │  │              │  │              │  │              │
    │ • View all   │  │ • View all   │  │ • View       │  │ • Sales      │
    │ • Filter     │  │ • Details    │  │   feedback   │  │ • Analytics  │
    │ • Status     │  │ • Contact    │  │ • Ratings    │  │ • Stats      │
    │ • Cancel     │  │ • Edit info  │  │ • Messages   │  │              │
    └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘
           
           ╔═══════════════════════════════════════════════════╗
           ║    👥 CUSTOMER DATA SECTION (NEW!) ⭐             ║
           ║    (Monitor all customer interactions)            ║
           ╚═══════════════════════════════════════════════════╝
           │
           ├────────────────────────────────────────────────────┐
           │                                                    │
           ↓                    ↓                               ↓
    ┌────────────────────┐  ┌──────────────┐      ┌─────────────────────┐
    │ CUSTOMER FEEDBACK  │  │ CUSTOMER     │      │ CUSTOMER ORDERS     │
    │ /admin/customer-   │  │ WISHLIST     │      │ /admin/customer-    │
    │ feedback           │  │ /admin/      │      │ orders              │
    │                    │  │ customer-    │      │                     │
    │ • All feedback     │  │ wishlist     │      │ • All orders        │
    │ • Names, emails    │  │              │      │ • Filter by status  │
    │ • Ratings (⭐⭐⭐) │  │ • All items  │      │ • View details      │
    │ • Messages         │  │ • Customer   │      │ • Customer info     │
    │ • Dates            │  │   emails     │      │ • Items in order    │
    │ • Status           │  │ • Plant info │      │ • Shipping address  │
    │ • View in modal    │  │ • Prices     │      │ • Update status     │
    └────────────────────┘  │ • Remove     │      │ • Cancel order      │
                            │ • Dates      │      │ • View in modal     │
                            └──────────────┘      └─────────────────────┘

           │
           └────────────────────────────────────────────────────┐
                                                                │
                                                                ↓
                                                        ┌──────────────┐
                                                        │ SETTINGS ⚙️   │
                                                        │ /admin/      │
                                                        │ settings     │
                                                        │              │
                                                        │ • Config     │
                                                        │ • Profile    │
                                                        │ • Logout     │
                                                        └──────────────┘
```

---

## 📱 NAVIGATION MENU (SIDEBAR)

### 🌿 Main Menu Items
```
┌─ Sidebar Menu (Always Available on Admin Panel)
│
├─ 🏠 Dashboard
│  └─ Overview with stats cards
│
├─ 🌿 Manage Plants
│  └─ Add, edit, delete products
│
├─ 🏷️ Categories
│  └─ Manage product categories
│
├─ 📦 Stock
│  └─ Track inventory
│
├─ 📦 Orders
│  └─ View and manage all orders
│
├─ 👥 Customers
│  └─ Customer management
│
├─ 📈 Reports
│  └─ Sales analytics
│
├─ 💬 Feedback
│  └─ Internal feedback
│
├─ 🎁 Offers
│  └─ Create promotions
│
├─ 📊 CUSTOMER DATA (NEW SECTION)
│  ├─ 💬 Customer Feedback
│  │  └─ View all customer feedback
│  ├─ ❤️ Wishlist Items
│  │  └─ View all wishlist items
│  └─ 📦 Customer Orders
│     └─ View and manage customer orders
│
├─ ⚙️ Settings
│  └─ System configuration
│
└─ 🚪 Logout
   └─ Exit admin panel
```

---

## 🔗 DIRECT LINKS

### CLIENT URLs (No Authentication)
```
Dashboard      → http://localhost:3000/client
Shop           → http://localhost:3000/client/shop
Orders         → http://localhost:3000/client/orders
Wishlist       → http://localhost:3000/client/wishlist
Feedback       → http://localhost:3000/client/feedback
Checkout       → http://localhost:3000/client/checkout
```

### ADMIN URLs (Protected - Need Login)
```
Admin Login    → http://localhost:3000/login

After Login:
Dashboard      → http://localhost:3000/admin
Products       → http://localhost:3000/admin/products
Categories     → http://localhost:3000/admin/categories
Stock          → http://localhost:3000/admin/stock
Orders         → http://localhost:3000/admin/orders
Customers      → http://localhost:3000/admin/customers
Reports        → http://localhost:3000/admin/reports
Feedback       → http://localhost:3000/admin/feedback
Offers         → http://localhost:3000/admin/offers
Settings       → http://localhost:3000/admin/settings

NEW CUSTOMER DATA:
Customer Feedback  → http://localhost:3000/admin/customer-feedback
Customer Wishlist  → http://localhost:3000/admin/customer-wishlist
Customer Orders    → http://localhost:3000/admin/customer-orders
```

---

## 💡 HOW TO USE EACH PAGE

### 🛒 Shop Page
1. Browse plants with images
2. Use search to find plants
3. Filter by category dropdown
4. Click "Add to Cart" to add plants
5. Click "❤️" to add to wishlist
6. View cart on right side
7. Click "Proceed to Checkout" when ready

### 📦 Checkout Page
1. Fill billing information
2. Enter shipping address
3. Select payment method (COD/Card/UPI)
4. Review order summary
5. Click "Place Order" button
6. Auto-redirected to Orders page

### 💬 Feedback Page
1. Enter your name
2. Enter your email
3. Enter your phone number
4. Select rating (Excellent/Good/Average/Fair/Poor)
5. Write your feedback message
6. Click "Submit Feedback"
7. See success message

### ❤️ Wishlist Page
1. View all your saved plants
2. Click "Remove" to delete from wishlist
3. Click "Move to Cart" to add to shopping cart
4. Empty wishlist if no items saved

### 📦 My Orders Page (Customer)
1. View all your placed orders
2. Click order card to see details
3. View order timeline
4. See all items in order
5. Check shipping address
6. View price breakdown
7. Cancel order if available

### 👨‍💼 Admin Dashboard
1. View overview statistics
2. See quick access cards
3. Navigate using sidebar menu

### 💬 Customer Feedback (Admin)
1. View table with all feedback
2. See customer details
3. View ratings as stars
4. Click row to see full details in modal
5. Close modal to go back

### ❤️ Customer Wishlist (Admin)
1. View all saved wishlist items
2. See customer email
3. View plant name and price
4. See when item was added
5. Click "Remove" to delete

### 📦 Customer Orders (Admin)
1. Filter by status (Pending/Processing/Shipped/Delivered/Cancelled)
2. View all orders in table
3. See order ID and customer info
4. Click row to see full order details
5. In modal: Update order status, view items, cancel order
6. Status badges show order state

---

## 🎨 UI ELEMENTS GUIDE

### Buttons
- **Green Button** - Primary action (Shop theme)
- **Light Green** - Secondary action
- **Red Button** - Delete/Remove action
- **Orange Button** - Edit/Update action
- **Blue Button** - Info/Details action

### Status Badges
- 🟡 **Pending** - Order awaiting processing
- 🔵 **Processing** - Order being prepared
- 🔵 **Shipped** - Order on the way
- 🟢 **Delivered** - Order completed
- 🔴 **Cancelled** - Order cancelled

### Icons
- 🌿 Plant/Product
- 🛒 Shopping cart
- 📦 Orders
- ❤️ Wishlist/Favorites
- 💬 Feedback/Comments
- 👥 Customers
- 📊 Dashboard/Stats
- ⚙️ Settings
- 🚪 Logout

---

## 📊 DATA FLOW

```
Customer Action          →  Frontend Component  →  API Call  →  Backend  →  Database
─────────────────────────────────────────────────────────────────────────────────────

1. Add to Wishlist       →  ClientPlantShop     →  POST wishlist  →  server  →  MongoDB
2. Submit Feedback       →  ClientFeedback      →  POST feedback  →  server  →  MongoDB
3. Place Order           →  ClientCheckout      →  POST orders    →  server  →  MongoDB
4. View Feedback (Admin) →  AdminFeedback       →  GET feedback   →  server  →  MongoDB
5. View Wishlist (Admin) →  AdminWishlist       →  GET wishlist   →  server  →  MongoDB
6. View Orders (Admin)   →  AdminAllOrders      →  GET orders     →  server  →  MongoDB
7. Update Status (Admin) →  AdminAllOrders      →  PUT orders/:id →  server  →  MongoDB
```

---

## ⚡ KEY FEATURES AT A GLANCE

| Feature | Location | Status |
|---------|----------|--------|
| Shop & Browse | /client/shop | ✅ Active |
| Cart Persistence | localStorage | ✅ Working |
| Wishlist | /client/wishlist | ✅ Active |
| Feedback | /client/feedback | ✅ Active |
| Checkout | /client/checkout | ✅ Active |
| Order Tracking | /client/orders | ✅ Active |
| View Feedback | /admin/customer-feedback | ✅ Active |
| View Wishlist | /admin/customer-wishlist | ✅ Active |
| Manage Orders | /admin/customer-orders | ✅ Active |
| Protected Routes | Auth system | ✅ Working |
| Responsive Design | All pages | ✅ Active |
| Green Color Scheme | Admin theme | ✅ Applied |

---

## 🎯 NEXT STEPS

1. **Start the Backend**
   ```bash
   cd backend
   npm start
   ```

2. **Start the Frontend**
   ```bash
   npm start
   ```

3. **Visit Client Panel**
   - http://localhost:3000/client

4. **Test Admin Panel**
   - http://localhost:3000/login
   - Use admin credentials
   - Visit http://localhost:3000/admin

5. **Explore New Features**
   - Browse shop
   - Add to cart & wishlist
   - Submit feedback
   - Place order
   - View admin dashboards

---

**Version:** 2.0 - Complete E-Commerce Solution
**Status:** ✅ Ready to Use
**Last Updated:** January 18, 2026
