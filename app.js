const express = require("express");
const app = express();

app.use(express.json());

// Import Routes
const productRoutes = require("./Routes/productRoutes");
const userRoutes = require("./Routes/userRoutes");
const cartRoutes = require("./Routes/cartRoutes");
const orderRoutes = require("./Routes/orderRoutes");

// Logger Middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Use Routes
app.use("/products", productRoutes);
app.use("/users", userRoutes);
app.use("/cart", cartRoutes);
app.use("/orders", orderRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  res.status(500).json({ message: "Server Error", error: err.message });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});