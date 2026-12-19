// backend/server.js
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const Product = require("./models/Product");

const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const newsletterRoutes = require("./routes/newsletterRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Seed products only when collection is empty
async function seedDefaultProducts() {
  try {
    const count = await Product.countDocuments();
    if (count > 0) return;

    await Product.insertMany([
      {
        name: "Tree Runner",
        color: "White",
        price: 110,
        category: "Runners",
        badge: "Bestseller",
        url: "product-runner-white.html",
        image: "images/runner-white.jpg"
      },
      {
        name: "Tree Dasher 2",
        color: "Anthracite",
        price: 135,
        category: "Runners",
        badge: "New",
        url: "product-dasher.html",
        image: "images/dasher.jpg"
      },
      {
        name: "Tree Lounger",
        color: "Mushroom",
        price: 105,
        category: "Loungers",
        badge: "",
        url: "product-lounger.html",
        image: "images/lounger.jpg"
      }
    ]);

    console.log("Default products seeded into MongoDB.");
  } catch (err) {
    console.error("Auto-seed products error:", err.message);
  }
}

// Middleware
const allowedOrigins = process.env.CLIENT_ORIGIN
  ? process.env.CLIENT_ORIGIN.split(",").map((origin) => origin.trim())
  : null;

app.use(
  cors({
    origin: allowedOrigins || true,
    credentials: true
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend static files from ../public
app.use(express.static(path.join(__dirname, "..", "public")));

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({ ok: true, message: "Allbirds API is running" });
});

// API Routes
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/newsletter", newsletterRoutes);

// 404 handler for unknown API routes
app.use("/api", (req, res) => {
  res.status(404).json({ message: "API route not found" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Unhandled server error:", err);
  res.status(err.status || 500).json({
    message: err.message || "Internal server error"
  });
});

// Connect DB first, seed if empty, then start server
async function startServer() {
  await connectDB();
  await seedDefaultProducts();

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();