
const mongoose = require("mongoose");

const importLogSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
      enum: ["students", "employees"]
    },

    fileName: {
      type: String,
      required: true
    },

    totalRows: {
      type: Number,
      required: true,
      min: 0
    },

    savedRows: {
      type: Number,
      required: true,
      min: 0
    },

    rejectedRows: {
      type: Number,
      required: true,
      min: 0
    },

    importedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    createdAt: {
      type: Date,
      default: Date.now
    }
  }
);

module.exports = mongoose.model("ImportLog", importLogSchema);
