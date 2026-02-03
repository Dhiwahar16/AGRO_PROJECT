// sensor controller

import SensorReading from "../models/SensorReading.js";
import Device from "../models/Device.js";

export const ingestSensorData = async (req, res) => {
  try {
    const data = req.body;

    const saved = await SensorReading.create(data);

    await Device.findOneAndUpdate(
      { deviceId: data.deviceId },
      { lastSeen: new Date() },
      { upsert: true }
    );

    res.status(201).json({
      success: true,
      id: saved._id
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const last24Hours = async (req, res) => {
  const { deviceId } = req.query;

  const since = new Date(Date.now() - 24 * 60 * 60 * 1000);

  const data = await SensorReading.find({
    deviceId,
    timestamp: { $gte: since }
  }).sort({ timestamp: 1 });

  res.json(data);
};
