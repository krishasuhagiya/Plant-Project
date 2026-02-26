# 🚨 Quick Fix for 404 Error

## Step 1: Check Backend Status (DO THIS NOW)

Open a new Terminal and run:

```bash
cd backend
npm start
```

**Expected Output:**
```
✅ MongoDB Connected
🚀 Server running on http://localhost:5000
```

**If you see errors:**
- Make sure you have another terminal running `mongod` (MongoDB server)
- Check that port 5000 is not already in use

---

## Step 2: Verify MongoDB is Running

Open a new Terminal and check if MongoDB is running:

**Windows PowerShell:**
```powershell
Get-Process mongod
```

**If no process appears, start MongoDB:**
```powershell
mongod
```

**Expected Output:**
```
[initandlisten] waiting for connections on port 27017
```

---

## Step 3: Test Backend API (Browser Console)

1. Open your browser (http://localhost:3000)
2. Press **F12** to open Developer Console
3. Paste this and press Enter:

```javascript
fetch('http://localhost:5000/api/test')
  .then(r => r.json())
  .then(d => console.log('✅ Backend Response:', d))
  .catch(e => console.error('❌ Error:', e))
```

**If you see ✅ Backend Response: { message: "✅ Backend is running!", ... }**
→ Backend is working! ✅

**If you see ❌ Error: Failed to fetch**
→ Backend is NOT running! Start it in Step 1 ⬆️

---

## Step 4: Test Order Submission

1. From browser console, run:
```javascript
fetch('http://localhost:5000/api/orders', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    customerEmail: 'test@example.com',
    customerName: 'Test User',
    items: [{ productId: '1', quantity: 2, price: 300 }],
    totalAmount: 600,
    status: 'Pending'
  })
})
.then(r => r.json())
.then(d => console.log('✅ Order Created:', d))
.catch(e => console.error('❌ Error:', e))
```

**If successful:**
→ Go to Admin Panel → Customer Orders → Click Refresh ✅

**If 404 error:**
→ Backend endpoint not responding! Check terminal for errors ❌

---

## 🎯 Complete Checklist

- [ ] MongoDB is running (Terminal 1 shows "waiting for connections")
- [ ] Backend is running (Terminal 2 shows "Server running on http://localhost:5000")
- [ ] API test endpoint returns ✅ response
- [ ] Order submission returns success response
- [ ] Admin can see orders after refresh

---

## Terminal Setup

**Terminal 1 - MongoDB:**
```
mongod
```

**Terminal 2 - Backend:**
```
cd backend
npm start
```

**Terminal 3 - Frontend:**
```
npm start
```

Then open http://localhost:3000 in your browser.

---

## If Still Getting 404:

Check these:
1. Is port 5000 in use? → `netstat -ano | findstr :5000` (Windows)
2. Is there a firewall blocking? → Try disabling temporarily
3. Are CORS errors in console? → Check browser F12 Network tab
4. Is the backend console showing the POST request? → Add logs if not
