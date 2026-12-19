
const mongoose = require("mongoose");

const duePaymentSchema = new mongoose.Schema(
  {
    due: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Due",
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
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("DuePayment", duePaymentSchema);
