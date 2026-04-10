// Import mongoose
const mongoose = require("mongoose");

// Define the Transaction schema
const transactionSchema = new mongoose.Schema({
  // Amount of the transaction
  amount: {
    type: Number,
    required: true,
  },
  // Type: either "income" or "expense"
  type: {
    type: String,
    enum: ["income", "expense"],
    required: true,
  },
  // Description of the transaction
  description: {
    type: String,
    required: true,
  },
  // Date of the transaction (defaults to current date)
  date: {
    type: Date,
    default: Date.now,
  },
});

// Create and export the model
module.exports = mongoose.model("Transaction", transactionSchema);
