// notification settings

import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    userId: String,

    deviceId: {
      type: String,
      required: true
    },

    intervalHours: {
      type: Number,
      default: 24
    },

    thresholds: {
      temperature: Number,
      soilMoisture: Number,
      humidity: Number
    },

    lastSent: Date
  },
  { timestamps: true }
);

export default mongoose.model("Notification", notificationSchema);
