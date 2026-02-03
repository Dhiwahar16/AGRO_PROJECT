// store time-series sensor data efficiently

import mongoose from "mongoose";

const sensorSchema = new mongoose.Schema({
  deviceId: {
    type: String,
    required: true
  },

  temperature: Number,
  humidity: Number,
  soilMoisture: Number,
  waterPH: Number,
  climate: String,

  timestamp: {
    type: Date,
    default: Date.now
  }
});

sensorSchema.index({ deviceId: 1, timestamp: -1 });

export default mongoose.model("SensorReading", sensorSchema);
