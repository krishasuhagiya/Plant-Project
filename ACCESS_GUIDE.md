# 🌐 Client Panel - Access URLs & Navigation

## 📍 Main URLs

### Dashboard (Home)
```
URL: http://localhost:3000/client
Description: Landing page with store info, categories, and featured products
Features: Navigation, hero section, category showcase, footer
```

### Plant Shop
```
URL: http://localhost:3000/client/shop
Description: Main shopping interface with plant catalog
Features: Search, category filter, add to cart, shopping cart view
```

### My Orders
```
URL: http://localhost:3000/client/orders
Description: Order tracking and management page
Features: Order filtering, status view, order details modal, timeline
```

---

## 🗺️ Navigation Flow

```
Starting Point
     ↓
┌────────────────────┐
│ /client (Dashboard)│
└────────┬───────────┘
         │
    ┌────┴────┐
    ↓         ↓
┌───────┐  ┌────────┐
│ Shop  │  │ Orders │
│(/shop)│  │(/orders)
└───────┘  └────────┘
    ↓         ↓
    └────┬────┘
         ↓
   All navigate back
   to dashboard via
   navbar/links
```

---

## 🧭 Direct Access

### Via Navbar (All Pages)
- **Dashboard Button** → `/client`
- **Shop Link** → `/client/shop`
- **Orders Link** → `/client/orders`
- **Account Button** → (Future feature)

### From Dashboard
- **Start Shopping** button → `/client/shop`
- **Shop Link** in navbar → `/client/shop`
- **Category Cards** → `/client/shop` (with category filter)
- **Featured Plants** → `/client/shop`
- **Browse Categories** → `/client/shop`

### From Shop
- **Cart Button** → Shows cart overlay on same page
- **Store Logo** → `/client`
- **Orders Link** → `/client/orders`
- **Shop Link** → Stays on `/client/shop`

### From Orders
- **Shop Link** → `/client/shop`
- **Dashboard Link** → `/client`
- **Order Details** → Modal popup on same page

---

## 🎯 Feature Access Map

### Dashboard Features
| Feature | How to Access |
|---------|-------------|
| Categories | View cards on dashboard or go to shop |
| Featured Products | Scroll on dashboard or go to shop |
| Store Info | Footer section on dashboard |
| Navigation | Navbar (always visible) |

### Shop Features
| Feature | How to Access |
|---------|-------------|
| Search | Type in search box (sidebar) |
| Categories | Click category button (sidebar) |
| Products | Scroll grid view |
| Add to Cart | Click "Add to Cart" button |
| Cart View | Click cart button (top) |
| Quantity Control | Use +/- buttons in cart |
| Remove Items | Click X on cart item |

### Orders Features
| Feature | How to Access |
|---------|-------------|
| View Orders | Go to /client/orders |
| Filter Orders | Click status buttons |
| Order Details | Click on order card |
| Timeline | View in order details modal |
| Cancel Order | Click "Cancel Order" in modal |
| Close Modal | Click X or "Close" button |

---

## 🔐 Authentication Status

### Public Routes (No Login Required)
```
✅ /client           - Dashboard accessible
✅ /client/shop      - Shop accessible
✅ /client/orders    - Orders accessible (demo data)
```

### Protected Routes (Requires Admin Login)
```
🔒 /                 - Admin dashboard (protected)
🔒 /products         - Admin products (protected)
🔒 /categories       - Admin categories (protected)
... (all admin routes)
```

---

## 📱 Responsive Breakpoints

### Desktop (1024px+)
```
Full layout with:
- Sidebar on shop page
- Multi-column grid
- Full-size modals
- All features visible
```

### Tablet (768-1024px)
```
Adjusted layout:
- Sidebar converts to full width
- 2-column grid
- Adapted spacing
- Touch-friendly buttons
```

### Mobile (480-768px)
```
Simplified layout:
- Single column grid
- Full-width cards
- Stacked navigation
- Large touch targets
```

### Small Mobile (<480px)
```
Maximum simplification:
- One column only
- Minimal spacing
- Large buttons
- Simplified modals
```

---

## 🔗 Quick Navigation Reference

### Keyboard Shortcuts (Browser)
```
F5              - Refresh page
Ctrl + Shift + K - Developer console (debug)
F12             - Developer tools
```

### Browser Navigation
```
Back Button    - Go to previous page
Forward Button - Go to next page
URL Bar        - Type any URL above
```

### In-App Navigation
```
Navbar Logo    - Always goes to /client
Navbar Links   - Shop, Orders, About
Category Card  - Filters shop by category
Order Card     - Opens order details
Cart Button    - Shows/hides cart
```

---

## 🎨 Page Layouts at a Glance

### Dashboard Layout
```
┌─────────────────────────────────────┐
│ Navbar with navigation              │
├─────────────────────────────────────┤
│ Hero Section with CTA               │
├─────────────────────────────────────┤
│ Categories Section                  │
├─────────────────────────────────────┤
│ Featured Products Section           │
├─────────────────────────────────────┤
│ Features Highlight Section          │
├─────────────────────────────────────┤
│ Footer with Contact Info            │
└─────────────────────────────────────┘
```

### Shop Layout
```
┌──────────────┬──────────────────────┐
│              │ Header with Cart     │
│ SIDEBAR      ├──────────────────────┤
│              │ Plant Grid           │
│ • Search     │ (responsive columns) │
│ • Categories │                      │
│              │ OR CART VIEW         │
│              │                      │
└──────────────┴──────────────────────┘
```

### Orders Layout
```
┌─────────────────────────────────────┐
│ Header with Title                   │
├─────────────────────────────────────┤
│ Status Filter Buttons               │
├─────────────────────────────────────┤
│ Order Cards Grid                    │
│ (responsive layout)                 │
└─────────────────────────────────────┘

PLUS: Clickable modal for details
```

---

## 💡 Navigation Tips

### Best Way to Explore
1. **Start at Dashboard** - Get overview
2. **Go to Shop** - Browse products
3. **Add to Cart** - Test shopping
4. **Check Orders** - View demo orders
5. **Click Order Details** - See timeline
6. **Navigate Back** - Use navbar

### Quick Testing Route
```
/client → [START SHOPPING] → /shop → 
Search for plant → Add to Cart → 
View Cart → /orders → Filter → 
Click order → View details
```

### Admin Route (if needed)
```
Note: Admin routes are protected
You need to login first
Then navigate to admin sections
```

---

## 🎯 Feature Locations

### Find Search
- Location: Shop page, left sidebar
- Use: Type plant name to filter

### Find Categories
- Location: Shop sidebar (buttons) or Dashboard (cards)
- Use: Click to filter by type

### Find Cart
- Location: Shop page, top right cart button
- Use: Click to toggle cart view

### Find Orders
- Location: Orders page (/client/orders)
- Use: View all your orders

### Find Order Timeline
- Location: Click any order card to see details
- Use: Shows order progress

### Find Store Info
- Location: Dashboard footer
- Use: Contact and general info

---

## 🔄 Page Transitions

### Smooth Navigation Flow
```
Any Page with Navbar
      ↓
Click Logo → Dashboard
      ↓
Click Shop → Shop
      ↓
Click Orders → Orders
      ↓
Click Account → (Future feature)
```

### Back Navigation
```
Any Page
      ↓
Browser Back Button → Previous page
      ↓
OR
      ↓
Click Navbar Link → Go to specific page
```

---

## 📊 Page Load Order

1. **First Load** → `/client` (Dashboard)
2. **Then Visit** → `/client/shop` (Shop)
3. **Then Check** → `/client/orders` (Orders)
4. **Switch Between** → Using navbar

---

## ✨ Interactive Elements

### On Dashboard
- Navbar links (navigation)
- Hero CTA button (go to shop)
- Category cards (open shop with filter)
- Featured product buttons (add to cart via shop)

### On Shop
- Search box (real-time filter)
- Category buttons (filter)
- Plant cards (view details)
- Add to cart buttons (add items)
- Cart button (toggle view)
- Quantity controls (in cart)
- Remove buttons (in cart)

### On Orders
- Filter buttons (change status)
- Order cards (click for details)
- Modal close button (X)
- Cancel order button (cancel if possible)
- Status badges (visual indicator)

---

## 🎓 Complete User Journey

```
New User:
1. Land on http://localhost:3000/client
2. See dashboard with info
3. Click [START SHOPPING]
4. Browse plants in shop
5. Search or filter by category
6. Add plants to cart
7. View cart with summary
8. (Would proceed to checkout)
9. Go to Orders page
10. See demo orders
11. Click to see details
12. View timeline and shipping

Returning User:
1. Go directly to /client/shop
2. Search for specific plants
3. Quick add to cart
4. View previous orders
5. Track delivery status
```

---

## 🎯 Summary

| Feature | URL | Access Point |
|---------|-----|--------------|
| Dashboard | /client | Navbar, Logo |
| Shop | /client/shop | Navbar, CTA, Dashboard |
| Orders | /client/orders | Navbar, Dashboard |
| Search | /client/shop | Sidebar |
| Categories | Both /client & /client/shop | Sidebar, Cards |
| Cart | /client/shop | Top Right Button |
| Order Details | /client/orders | Click Order Card |
| Timeline | /client/orders modal | Click Order Card |

---

## 🚀 Start Exploring

**Begin your journey here:** http://localhost:3000/client

All navigation is intuitive and accessible from anywhere in the app! 🌿
