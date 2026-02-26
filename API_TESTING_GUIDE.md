# 🧪 API TESTING - QUICK REFERENCE

---

## HOW TO TEST APIS DIRECTLY

### Using Browser Console
1. Open DevTools: `F12`
2. Go to Console tab
3. Copy and paste these commands

---

## 📡 TEST ORDER API

### Test: Place Order
```javascript
// Send test order
fetch('http://localhost:5000/api/orders', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    customerName: 'Test User',
    customerEmail: 'test@example.com',
    customerPhone: '9876543210',
    items: [{ name: 'Rose', price: 299, quantity: 2 }],
    subtotal: 598,
    delivery: 50,
    tax: 30,
    total: 678,
    shippingAddress: { address: '123 St', city: 'Mumbai', zip: '400001' },
    status: 'Pending',
    paymentMethod: 'COD'
  })
})
.then(r => r.json())
.then(data => console.log('✅ Order Created:', data))
.catch(err => console.error('❌ Error:', err));
```

### Test: Get All Orders
```javascript
fetch('http://localhost:5000/api/orders')
  .then(r => r.json())
  .then(data => console.log('📦 Orders:', data))
  .catch(err => console.error('❌ Error:', err));
```

### Test: Get Orders by Email
```javascript
fetch('http://localhost:5000/api/orders/test@example.com')
  .then(r => r.json())
  .then(data => console.log('📦 Customer Orders:', data))
  .catch(err => console.error('❌ Error:', err));
```

---

## 💬 TEST FEEDBACK API

### Test: Submit Feedback
```javascript
// Send test feedback
fetch('http://localhost:5000/api/feedback', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '9876543210',
    message: 'Great service!',
    rating: 5
  })
})
.then(r => r.json())
.then(data => console.log('✅ Feedback Created:', data))
.catch(err => console.error('❌ Error:', err));
```

### Test: Get All Feedback
```javascript
fetch('http://localhost:5000/api/feedback')
  .then(r => r.json())
  .then(data => console.log('💬 Feedback:', data))
  .catch(err => console.error('❌ Error:', err));
```

---

## ❤️ TEST WISHLIST API

### Test: Add to Wishlist
```javascript
fetch('http://localhost:5000/api/wishlist', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    customerEmail: 'test@example.com',
    plantId: '1',
    plantName: 'Rose',
    plantPrice: 299,
    plantImage: '/uploads/rose.jpg'
  })
})
.then(r => r.json())
.then(data => console.log('✅ Added to Wishlist:', data))
.catch(err => console.error('❌ Error:', err));
```

### Test: Get Wishlist
```javascript
fetch('http://localhost:5000/api/wishlist/test@example.com')
  .then(r => r.json())
  .then(data => console.log('❤️ Wishlist:', data))
  .catch(err => console.error('❌ Error:', err));
```

---

## 🔧 MONGOSH COMMANDS

### Open MongoDB Shell
```bash
mongosh
```

### Connect to Database
```javascript
use plantAdmin
```

### Check Collections
```javascript
// Orders
db.orders.find().pretty()

// Feedback
db.feedbacks.find().pretty()

// Wishlist
db.wishlists.find().pretty()
```

### Count Documents
```javascript
db.orders.countDocuments()
db.feedbacks.countDocuments()
db.wishlists.countDocuments()
```

### Clear Collections (if needed)
```javascript
db.orders.deleteMany({})
db.feedbacks.deleteMany({})
db.wishlists.deleteMany({})
```

### Find by Email
```javascript
db.orders.find({ customerEmail: 'test@example.com' })
```

---

## 📊 EXPECTED RESPONSES

### Successful Order Response
```json
{
  "_id": "507f...",
  "orderId": "ORD-1705596900000",
  "customerName": "Test User",
  "customerEmail": "test@example.com",
  "customerPhone": "9876543210",
  "items": [...],
  "subtotal": 598,
  "delivery": 50,
  "tax": 30,
  "total": 678,
  "shippingAddress": {...},
  "status": "Pending",
  "paymentMethod": "COD",
  "createdAt": "2024-01-18...",
  "updatedAt": "2024-01-18..."
}
```

### Successful Feedback Response
```json
{
  "_id": "507f...",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "message": "Great service!",
  "rating": 5,
  "status": "New",
  "createdAt": "2024-01-18...",
  "updatedAt": "2024-01-18..."
}
```

---

## ⚠️ ERROR RESPONSES

### Common Errors

**Connection Refused**
```
Error: connect ECONNREFUSED 127.0.0.1:5000
```
**Fix:** Start backend server

**MongoDB Error**
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Fix:** Start MongoDB

**Validation Error**
```json
{
  "message": "Validation error"
}
```
**Fix:** Check all required fields are provided

---

## 🔄 FLOW VERIFICATION

### Complete Test Flow
```
1. Place order from client
   ↓
2. See success message
   ↓
3. Go to admin panel
   ↓
4. Click Refresh button
   ↓
5. See order in table ✅

Same for feedback
```

---

**Ready to Test!** ✅
