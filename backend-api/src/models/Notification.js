// notification settings

import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    userId: String,

    intervalHours: Number,

    thresholds: {
      temperature: Number,
      soilMoisture: Number,
    },

    lastSent: Date,
  },
  { timestamps: true }
);

export default mongoose.model("Notification", notificationSchema);
