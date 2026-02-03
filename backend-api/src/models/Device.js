// monitor hardware health and connection

import mongoose from "mongoose";

const deviceSchema = new mongoose.Schema(
  {
    deviceId: { type: String, unique: true },

    location: String,

    sensors: [String],

    status: {
      type: String,
      default: "ACTIVE"
    },

    lastSeen: Date
  },
  { timestamps: true }
);

export default mongoose.model("Device", deviceSchema);
