
const mongoose = require("mongoose");

const dueSchema = new mongoose.Schema(
  {
    partyName: {
      type: String,
      required: true
    },

    type: {
      type: String,
      enum: ["receivable", "payable"],
      required: true
    },

    totalAmount: {
      type: Number,
      required: true,
      min: 0.01
    },

    paidAmount: {
      type: Number,
      default: 0,
      min: 0
    },

    dueDate: {
      type: Date,
      required: true
    },

    status: {
      type: String,
      enum: ["pending", "partial", "paid"],
      default: "pending"
    },

    note: {
      type: String
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Due", dueSchema);
