
const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    duration: {
      type: String,
      required: true
    },

    admissionFee: {
      type: Number,
      required: true,
      min: 0
    },

    totalFee: {
      type: Number,
      required: true,
      min: 0
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Course", courseSchema);
