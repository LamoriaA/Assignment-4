// Import required modules
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

// Import routes
const transactionRoutes = require("./routes/transactions");

// Create Express app
const app = express();

// Middleware to parse JSON data from requests
app.use(express.json());

// Serve static files (HTML, CSS, JS) from the "public" folder
app.use(express.static(path.join(__dirname, "public")));

// Use transaction routes
app.use("/", transactionRoutes);

// MongoDB connection string (uses "mongo" as host when running in Docker)
const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://chathub4us_db_user:Uhv9DO2PoXimsOKe@cluster0.p4ittlo.mongodb.net/financedb?appName=Cluster0";

// Connect to MongoDB
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");

    // Start the server on port 3000
    app.listen(3000, () => {
      console.log("Server is running on http://localhost:3000");
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });
