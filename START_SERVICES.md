# 🚀 Start Services - Complete Guide

## Your 404 Error is Likely Because Services Aren't Running

The code is **✅ correct**. You just need to **start** MongoDB and Backend.

---

## ⚡ Quick Start (Copy-Paste These Commands)

### Step 1: Open First PowerShell Terminal (MongoDB)
```powershell
mongod
```

**Wait until you see:**
```
[initandlisten] waiting for connections on port 27017
```

### Step 2: Open Second PowerShell Terminal (Backend)
```powershell
cd e:\INTERNSHIP\Project\admin\backend
npm start
```

**Wait until you see:**
```
✅ MongoDB Connected
🚀 Server running on http://localhost:5000
```

### Step 3: Open Third PowerShell Terminal (Frontend)
```powershell
cd e:\INTERNSHIP\Project\admin
npm start
```

**Wait until browser opens at http://localhost:3000**

---

## 🔍 What Each Terminal Does

| Terminal | Command | Purpose | Expected Output |
|----------|---------|---------|-----------------|
| 1 | `mongod` | Database server | `[initandlisten] waiting for connections on port 27017` |
| 2 | `npm start` (in backend) | Backend API server | `🚀 Server running on http://localhost:5000` |
| 3 | `npm start` (in admin) | Frontend React app | Browser opens at `http://localhost:3000` |

---

## ✅ Once All 3 Are Running

1. **Open http://localhost:3000** (Frontend)
2. **Login as Admin:**
   - Email: `admin@example.com`
   - Password: `admin123`
3. **Test Order Submission:**
   - Go to **Client Panel** → **Shop**
   - Add product to cart
   - Go to **Checkout**
   - Fill form and click **Place Order**
   - **Check Terminal 2** for: `📥 POST /api/orders - Received: ...`
4. **View Order in Admin:**
   - Go to **Admin Panel** → **Customer Orders**
   - Click **🔄 Refresh** button
   - Should see your order appear!

---

## 🧪 Test Backend is Working

Once Terminal 2 shows `🚀 Server running on http://localhost:5000`:

1. Open browser F12 (Developer Tools)
2. Go to **Console** tab
3. Paste this:
```javascript
fetch('http://localhost:5000/api/test')
  .then(r => r.json())
  .then(d => console.log('✅ Backend Response:', d))
  .catch(e => console.error('❌ Error:', e))
```
4. Press Enter

**If you see:**
```
✅ Backend Response: { message: "✅ Backend is running!", ... }
```
→ **Backend is working!** ✅

**If you see:**
```
❌ Error: Failed to fetch
```
→ **Backend is NOT started!** Check Terminal 2

---

## 📊 Terminal 2 (Backend) - What to Look For

### ✅ HEALTHY STATE:
```
✅ MongoDB Connected
🚀 Server running on http://localhost:5000
```

### 📥 When Order is Placed:
```
📥 POST /api/orders - Received: { customerEmail: 'test@example.com', ... }
✅ Order saved successfully: 5f9d7c8b9e1234567890abcd
```

### 📥 When Admin Refreshes Orders:
```
📥 GET /api/orders
✅ Found 1 orders
```

### ❌ ERROR EXAMPLES:

**If MongoDB isn't running:**
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
→ Start Terminal 1: `mongod`

**If port 5000 is already in use:**
```
Error: listen EADDRINUSE: address already in use :::5000
```
→ Kill the process:
```powershell
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

---

## 🎯 Complete Workflow

### 1. Start Services (Do This First!)
```powershell
# Terminal 1
mongod

# Terminal 2 (Wait for Terminal 1 to show "waiting for connections")
cd e:\INTERNSHIP\Project\admin\backend
npm start

# Terminal 3 (Wait for Terminal 2 to show "Server running")
cd e:\INTERNSHIP\Project\admin
npm start
```

### 2. Test Backend (After Terminal 2 shows "Server running")
Open browser Console:
```javascript
fetch('http://localhost:5000/api/test').then(r => r.json()).then(d => console.log(d))
```

### 3. Login & Test Order
- Login: admin@example.com / admin123
- Go to Shop → Add product → Checkout → Place Order
- Check Terminal 2 for `📥 POST /api/orders` logs

### 4. View Order in Admin
- Go to Admin Panel → Customer Orders
- Click 🔄 Refresh
- Should see your order!

---

## 🛠️ Troubleshooting

### Problem: "Cannot find module" Error
```bash
cd backend
npm install
npm start
```

### Problem: Port 3000 Already in Use
```powershell
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F
npm start
```

### Problem: Still Getting 404
1. Check Terminal 2 is showing `🚀 Server running`
2. Check Terminal 1 is showing `[initandlisten] waiting`
3. Stop everything and restart
4. Verify http://localhost:3000 works
5. Open F12 → Network tab → Try order → Check if request shows 404

### Problem: Everything Starts But Orders Don't Save
Check Terminal 2 logs for `❌ Error`:
- If MongoDB error → Start Terminal 1
- If validation error → Check order data format
- If duplicate key error → Database has old data, clear it:
```powershell
# In backend terminal
mongo
use plantAdmin
db.orders.deleteMany({})
db.feedback.deleteMany({})
exit
```

---

## ✨ Success Checklist

- [ ] Terminal 1: `mongod` showing `[initandlisten] waiting for connections on port 27017`
- [ ] Terminal 2: `npm start` showing `✅ MongoDB Connected` and `🚀 Server running on http://localhost:5000`
- [ ] Terminal 3: `npm start` opened browser at `http://localhost:3000`
- [ ] Can login with admin@example.com / admin123
- [ ] Can place order from Client Panel
- [ ] Terminal 2 shows `📥 POST /api/orders` when order placed
- [ ] Can see order in Admin Panel after clicking 🔄 Refresh
- [ ] Can submit feedback from Client Panel
- [ ] Terminal 2 shows `📥 POST /api/feedback` when feedback submitted
- [ ] Can see feedback in Admin Panel after clicking 🔄 Refresh

---

**All 3 services must be running simultaneously. If any terminal closes, the system won't work.**

Keep all 3 terminals open while testing!
