
const mongoose = require("mongoose");

const salarySchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true
    },

    month: {
      type: Number,
      required: true,
      min: 1,
      max: 12
    },

    year: {
      type: Number,
      required: true
    },

    baseSalary: {
      type: Number,
      required: true,
      min: 0
    },

    bonus: {
      type: Number,
      default: 0,
      min: 0
    },

    deduction: {
      type: Number,
      default: 0,
      min: 0
    },

    netSalary: {
      type: Number,
      required: true,
      min: 0
    },

    status: {
      type: String,
      enum: ["pending", "paid"],
      default: "pending"
    },

    paidDate: {
      type: Date
    },

    expense: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Expense"
    }
  },
  { timestamps: true }
);

salarySchema.index(
  { employee: 1, month: 1, year: 1 },
  { unique: true }
);

module.exports = mongoose.model("Salary", salarySchema);
