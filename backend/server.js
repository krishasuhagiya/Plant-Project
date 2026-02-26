// ===============================
// 1️⃣ IMPORTS
// ===============================
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "ADMIN_SECRET_KEY";

// ===============================
// 2️⃣ APP INIT
// ===============================
const app = express();
app.use(cors());
app.use(express.json());

// ===============================
// 3️⃣ STATIC FOLDER
// ===============================
app.use("/uploads", express.static("uploads"));

// ===============================
// 🧪 TEST ENDPOINT
// ===============================
app.get("/api/test", (req, res) => {
  res.json({ 
    message: "✅ Backend is running!",
    timestamp: new Date(),
    port: 5000,
    mongoStatus: "Checking..."
  });
});

// ===============================
// 4️⃣ MONGODB CONNECT
// ===============================
mongoose
  .connect("mongodb://127.0.0.1:27017/plantAdmin")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// ===============================
// 5️⃣ MULTER CONFIG
// ===============================
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// ===============================
// 👤 ADMIN SCHEMA
// ===============================
const adminSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String
});
const Admin = mongoose.model("Admin", adminSchema);

// ===============================
// 🔐 DEFAULT ADMIN AUTO CREATE
// ===============================
mongoose.connection.once("open", async () => {
  const admin = await Admin.findOne({ email: "admin@example.com" });
  if (!admin) {
    const hashed = await bcrypt.hash("admin123", 10);
    await Admin.create({
      name: "Super Admin",
      email: "admin@example.com",
      password: hashed
    });
    console.log("✅ Default Admin Created");
  } else {
    console.log("ℹ️ Admin already exists");
  }
});

// ===============================
// 🔐 REGISTER API
// ===============================
app.post("/api/admin/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    console.log("📝 Register request:", { name, email });

    // Validate inputs
    if (!name || !email || !password) {
      console.log("❌ Missing fields");
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      console.log("❌ Email already exists:", email);
      return res.status(400).json({ message: "Email already registered" });
    }

    // Hash password
    const hashed = await bcrypt.hash(password, 10);

    // Create new admin
    const newAdmin = await Admin.create({
      name,
      email,
      password: hashed
    });

    console.log("✅ Admin registered:", email);
    res.status(201).json({
      message: "Admin registered successfully",
      admin: { name: newAdmin.name, email: newAdmin.email }
    });
  } catch (err) {
    res.status(500).json({ message: "Registration error: " + err.message });
  }
});

// ===============================
// 🔐 LOGIN API
// ===============================
app.post("/api/admin/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });
    if (!admin)
      return res.status(401).json({ message: "Admin not found" });

    const match = await bcrypt.compare(password, admin.password);
    if (!match)
      return res.status(401).json({ message: "Wrong password" });

    const token = jwt.sign(
      { id: admin._id },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      admin: { name: admin.name, email: admin.email }
    });
  } catch (err) {
    res.status(500).json({ message: "Login error" });
  }
});

// ===============================
// 🔐 AUTH MIDDLEWARE
// ===============================
const auth = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) return res.status(401).json({ message: "No token" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.adminId = decoded.id;
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};

// ===============================
// 👤 PROFILE API
// ===============================
app.get("/api/admin/profile", auth, async (req, res) => {
  const admin = await Admin.findById(req.adminId).select("-password");
  res.json(admin);
});

// ===============================
// 🌱 PLANT SCHEMA + APIs
// ===============================
const plantSchema = new mongoose.Schema(
  {
    name: String,
    category: String,
    price: Number,
    // stock: Number,
    description: String,
    plantType: String,
    sunlight: String,
    watering: String,
    image: String
  },
  { timestamps: true }
);
const Plant = mongoose.model("Plant", plantSchema);

app.get("/api/plants", async (req, res) => {
  res.json(await Plant.find());
});

app.post("/api/plants", upload.single("image"), async (req, res) => {
  const plant = new Plant({
    ...req.body,
    image: req.file ? `/uploads/${req.file.filename}` : ""
  });
  await plant.save();
  res.json(plant);
});

app.put("/api/plants/:id", upload.single("image"), async (req, res) => {
  const data = { ...req.body };
  if (req.file) data.image = `/uploads/${req.file.filename}`;
  res.json(await Plant.findByIdAndUpdate(req.params.id, data, { new: true }));
});

app.delete("/api/plants/:id", async (req, res) => {
  await Plant.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// ===============================
// 📦 STOCK
// ===============================
const stockSchema = new mongoose.Schema({
  plantName: String,
  quantity: Number
});
const Stock = mongoose.model("Stock", stockSchema);

app.get("/api/stock", async (req, res) => res.json(await Stock.find()));
app.post("/api/stock", async (req, res) => res.json(await Stock.create(req.body)));
app.put("/api/stock/:id", async (req, res) => {
  await Stock.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Updated" });
});
app.delete("/api/stock/:id", async (req, res) => {
  await Stock.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// ===============================
// 📂 CATEGORY
// ===============================
const categorySchema = new mongoose.Schema({
  name: String,
  status: String,
  image: String
});
const Category = mongoose.model("Category", categorySchema);

app.get("/api/categories", async (req, res) =>
  res.json(await Category.find())
);

app.post("/api/categories", upload.single("image"), async (req, res) => {
  res.json(await Category.create({
    name: req.body.name,
    status: req.body.status,
    image: req.file ? `/uploads/${req.file.filename}` : ""
  }));
});

app.put("/api/categories/:id", upload.single("image"), async (req, res) => {
  const data = { name: req.body.name, status: req.body.status };
  if (req.file) data.image = `/uploads/${req.file.filename}`;
  res.json(await Category.findByIdAndUpdate(req.params.id, data, { new: true }));
});

app.delete("/api/categories/:id", async (req, res) => {
  await Category.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// ===============================
// 🎁 OFFERS
// ===============================
const offerSchema = new mongoose.Schema({
  code: String,
  discount: Number,
  expiryDate: Date,
  status: String
});
const Offer = mongoose.model("Offer", offerSchema);

app.get("/api/offers", async (req, res) => res.json(await Offer.find()));
app.post("/api/offers", async (req, res) => res.json(await Offer.create(req.body)));
app.put("/api/offers/:id", async (req, res) => {
  await Offer.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Updated" });
});
app.delete("/api/offers/:id", async (req, res) => {
  await Offer.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// ===============================
// ⚙️ SETTINGS
// ===============================
const settingsSchema = new mongoose.Schema({
  storeName: String,
  email: String,
  phone: String,
  deliveryCharge: Number,
  taxPercent: Number,
  logo: String,
  maintenance: Boolean
});
const Settings = mongoose.model("Settings", settingsSchema);

app.get("/api/settings", async (req, res) => {
  let s = await Settings.findOne();
  if (!s) {
    s = await Settings.create({
      storeName: "Green Leaf Nursery",
      email: "info@greenleaf.com",
      deliveryCharge: 50,
      taxPercent: 5,
      maintenance: false
    });
  }
  res.json(s);
});

app.put("/api/settings", upload.single("logo"), async (req, res) => {
  const data = { ...req.body };
  if (req.file) data.logo = `/uploads/${req.file.filename}`;
  res.json(await Settings.findOneAndUpdate({}, data, { new: true }));
});

// ===============================
// � FEEDBACK
// ===============================
const feedbackSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    phone: String,
    message: String,
    rating: Number,
    status: { type: String, default: "New" }
  },
  { timestamps: true }
);
const Feedback = mongoose.model("Feedback", feedbackSchema);

app.get("/api/feedback", async (req, res) => {
  try {
    console.log("📥 GET /api/feedback");
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    console.log(`✅ Found ${feedbacks.length} feedbacks`);
    res.json(feedbacks);
  } catch (error) {
    console.error("❌ Error fetching feedback:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post("/api/feedback", async (req, res) => {
  try {
    console.log("📥 POST /api/feedback - Received:", req.body);
    const feedback = new Feedback(req.body);
    const savedFeedback = await feedback.save();
    console.log("✅ Feedback saved successfully:", savedFeedback._id);
    res.json({ success: true, feedbackId: savedFeedback._id, message: "Feedback submitted successfully", data: savedFeedback });
  } catch (error) {
    console.error("❌ Error saving feedback:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
});

app.put("/api/feedback/:id", async (req, res) => {
  res.json(await Feedback.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});

app.delete("/api/feedback/:id", async (req, res) => {
  await Feedback.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// ===============================
// ❤️ WISHLIST
// ===============================
const wishlistSchema = new mongoose.Schema(
  {
    customerEmail: String,
    plantId: String,
    plantName: String,
    plantPrice: Number,
    plantImage: String,
    addedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);
const Wishlist = mongoose.model("Wishlist", wishlistSchema);

app.get("/api/wishlist", async (req, res) => {
  res.json(await Wishlist.find());
});

app.get("/api/wishlist/:email", async (req, res) => {
  res.json(await Wishlist.find({ customerEmail: req.params.email }));
});

app.post("/api/wishlist", async (req, res) => {
  const wishlist = new Wishlist(req.body);
  await wishlist.save();
  res.json(wishlist);
});

app.delete("/api/wishlist/:id", async (req, res) => {
  await Wishlist.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// ===============================
// 📦 ORDERS (CUSTOMER ORDERS)
// ===============================
const orderSchema = new mongoose.Schema(
  {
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
    status: { type: String, default: "Pending" },
    paymentMethod: String,
    notes: String
  },
  { timestamps: true }
);
const Order = mongoose.model("Order", orderSchema);

app.get("/api/orders", async (req, res) => {
  try {
    console.log("📥 GET /api/orders");
    const orders = await Order.find().sort({ createdAt: -1 });
    console.log(`✅ Found ${orders.length} orders`);
    res.json(orders);
  } catch (error) {
    console.error("❌ Error fetching orders:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get("/api/orders/:email", async (req, res) => {
  try {
    console.log("📥 GET /api/orders/:email - Email:", req.params.email);
    const orders = await Order.find({ customerEmail: req.params.email }).sort({ createdAt: -1 });
    console.log(`✅ Found ${orders.length} orders for ${req.params.email}`);
    res.json(orders);
  } catch (error) {
    console.error("❌ Error fetching customer orders:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post("/api/orders", async (req, res) => {
  try {
    console.log("📥 POST /api/orders - Received:", req.body);
    const orderId = "ORD-" + Date.now();
    const order = new Order({ ...req.body, orderId });
    const savedOrder = await order.save();
    console.log("✅ Order saved successfully:", savedOrder._id);
    res.json({ success: true, orderId: savedOrder._id, message: "Order placed successfully", data: savedOrder });
  } catch (error) {
    console.error("❌ Error saving order:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
});

app.put("/api/orders/:id", async (req, res) => {
  res.json(await Order.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});

app.delete("/api/orders/:id", async (req, res) => {
  await Order.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// ===============================
// �🚀 SERVER START
// ===============================
const PORT = 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
