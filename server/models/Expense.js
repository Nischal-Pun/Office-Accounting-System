
const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },

    amount: {
      type: Number,
      required: true,
      min: 0.01
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true
    },

    date: {
      type: Date,
      default: Date.now
    },

    paidTo: {
      type: String
    },

    paymentMethod: {
      type: String,
      enum: ["cash", "bank", "online"],
      required: true
    },

    note: {
      type: String
    },

    source: {
      type: String,
      enum: ["manual", "salary", "due"],
      default: "manual"
    },

    sourceRef: {
      type: mongoose.Schema.Types.ObjectId
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Expense", expenseSchema);
