
const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema(
  {
    actor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    action: {
      type: String,
      required: true
    },

    module: {
      type: String,
      required: true
    },

    recordId: {
      type: mongoose.Schema.Types.ObjectId
    },

    message: {
      type: String,
      required: true
    },

    changes: [
      {
        field: {
          type: String
        },

        old: {
          type: mongoose.Schema.Types.Mixed
        },

        new: {
          type: mongoose.Schema.Types.Mixed
        }
      }
    ],

    createdAt: {
      type: Date,
      default: Date.now
    },

    readBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      }
    ]
  }
);

module.exports = mongoose.model("Activity", activitySchema);
