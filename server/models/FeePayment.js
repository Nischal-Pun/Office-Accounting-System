
const mongoose = require("mongoose");

const feePaymentSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true
    },

    amount: {
      type: Number,
      required: true,
      min: 0.01
    },

    date: {
      type: Date,
      default: Date.now
    },

    method: {
      type: String,
      enum: ["cash", "bank", "online"],
      required: true
    },

    feeHead: {
      type: String,
      required: true
    },

    receiptNo: {
      type: String,
      required: true,
      unique: true
    },

    note: {
      type: String
    },

    income: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Income",
      required: true
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("FeePayment", feePaymentSchema);
