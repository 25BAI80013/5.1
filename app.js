// Load environment variables
require("dotenv").config();

// Import packages
const express = require("express");

// Import DB connection
const connectDB = require("./config/db");

// Initialize app
const app = express();

// Middleware (important)
app.use(express.json());

// Connect to MongoDB
connectDB();

// Test route (optional but useful)
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Product routes
app.use("/api/products", require("./routes/productRoutes"));

// Define PORT
const PORT = process.env.PORT || 3000;

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});