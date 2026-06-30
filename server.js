require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

// =========================
// Database Connection
// =========================
require("./config/db");

// =========================
// Import Routes
// =========================
const productRoutes = require("./routes/products");
const cartRoutes = require("./routes/cart");
const userRoutes = require("./routes/users");
const authRoutes = require("./routes/auth");

// =========================
// Middleware
// =========================
app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// =========================
// Static Files
// =========================
app.use(express.static(path.join(__dirname, "public")));

app.use("/images", express.static(path.join(__dirname, "images")));

// =========================
// API Routes
// =========================
app.use("/products", productRoutes);

app.use("/cart", cartRoutes);

app.use("/users", userRoutes);

app.use("/auth", authRoutes);

// =========================
// Home Route
// =========================
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// =========================
// 404 Route
// =========================
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found"
    });
});

// =========================
// Start Server
// =========================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("==================================");
    console.log("📚 BookVerse Server Started");
    console.log(`🚀 http://localhost:${PORT}`);
    console.log("==================================");
});