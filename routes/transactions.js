// Import express and create a router
const express = require("express");
const router = express.Router();

// Import the Transaction model
const Transaction = require("../models/Transaction");

// POST /add → Add a new transaction
router.post("/add", async (req, res) => {
  try {
    // Get data from request body
    const { amount, type, description } = req.body;

    // Create a new transaction
    const transaction = new Transaction({ amount, type, description });

    // Save to database
    await transaction.save();

    // Send success response
    res.status(201).json({ message: "Transaction added", transaction });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /transactions → Get all transactions
router.get("/transactions", async (req, res) => {
  try {
    // Find all transactions, sorted by date (newest first)
    const transactions = await Transaction.find().sort({ date: -1 });

    // Send transactions as response
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /balance → Calculate total balance
router.get("/balance", async (req, res) => {
  try {
    // Get all transactions
    const transactions = await Transaction.find();

    // Calculate total income and total expense
    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach((t) => {
      if (t.type === "income") {
        totalIncome += t.amount;
      } else {
        totalExpense += t.amount;
      }
    });

    // Balance = income - expense
    const balance = totalIncome - totalExpense;

    // Send balance details
    res.json({ totalIncome, totalExpense, balance });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Export the router
module.exports = router;
