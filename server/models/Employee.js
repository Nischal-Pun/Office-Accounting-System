
const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    phone: {
      type: String,
      required: true
    },

    position: {
      type: String,
      required: true
    },

    monthlySalary: {
      type: Number,
      required: true,
      min: 0
    },

    joiningDate: {
      type: Date,
      required: true
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Employee", employeeSchema);
