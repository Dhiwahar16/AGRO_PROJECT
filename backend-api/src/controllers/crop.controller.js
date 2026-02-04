import CropSuggestion from "../models/CropSuggestion.js";
import SensorReading from "../models/SensorReading.js";

export const suggestCrop = async (req, res) => {
  try {
    const { deviceId } = req.body;

    if (!deviceId) {
      return res
        .status(400)
        .json({ message: "deviceId required" });
    }

    // Pull last 7 days of sensor data
    const since = new Date(
      Date.now() - 7 * 24 * 60 * 60 * 1000
    );

    const readings = await SensorReading.find({
      deviceId,
      timestamp: { $gte: since }
    })
      .sort({ timestamp: -1 })
      .limit(200);

    if (!readings.length) {
      return res.status(404).json({
        message: "Not enough sensor data"
      });
    }

    const latest = readings[0];

    // ----- RULE ENGINE (placeholder ML) -----
    let crops = [];
    let reasons = [];

    if (
      latest.soilMoisture > 50 &&
      latest.humidity > 60
    ) {
      crops.push("Rice");
      reasons.push(
        "High soil moisture and humidity levels"
      );
    } else if (latest.temperature > 30) {
      crops.push("Millet");
      reasons.push(
        "Crop tolerates high temperature"
      );
    } else {
      crops.push("Wheat");
      reasons.push("Moderate climate suitability");
    }

    const advantages = [
      "Environment matches crop needs",
      "Expected good yield"
    ];

    const drawbacks = [
      "Weather changes may affect output"
    ];

    const confidence = 0.7;

    // Save to DB
    const record = await CropSuggestion.create({
      deviceId,
      crops,
      reasons,
      advantages,
      drawbacks,
      confidence
    });

    res.json(record);
  } catch (err) {
    console.error("Crop Suggestion Error:", err);
    res.status(500).json({ error: err.message });
  }
};
