
const mongoose = require("mongoose");

const settingSchema = new mongoose.Schema(
  {
    officeName: {
      type: String,
      required: true
    },

    address: {
      type: String
    },

    phone: {
      type: String
    },

    panVatNumber: {
      type: String
    },

    logoUrl: {
      type: String
    },

    receiptPrefix: {
      type: String,
      default: "R"
    },

    accountantDefaultPermissions: {
      type: [String],
      default: []
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Setting", settingSchema);
