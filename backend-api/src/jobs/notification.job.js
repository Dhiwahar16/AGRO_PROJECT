import cron from "node-cron";
import Notification from "../models/Notification.js";
import SensorReading from "../models/SensorReading.js";

/**
 * Runs every 10 minutes (adjustable)
 * Checks only relevant devices & users
 * Prevents repeated alerts
 * Safe against crashes
 */

export const startNotificationJob = () => {
  cron.schedule("* * * * *", async () => {
    console.log("🔔 Notification job running...");

    try {
      const configs = await Notification.find();

      for (const config of configs) {
        // RATE LIMIT — skip if already sent recently
        if (
          config.lastSent &&
          Date.now() - config.lastSent.getTime() <
            config.intervalHours * 60 * 60 * 1000
        ) {
          continue;
        }

        const since = new Date(
          Date.now() - config.intervalHours * 60 * 60 * 1000
        );

        // Fetch only latest reading per device
        const latestReading = await SensorReading.findOne({
          deviceId: config.deviceId,
          timestamp: { $gte: since }
        }).sort({ timestamp: -1 });

        if (!latestReading) continue;

        let trigger = false;

        const { thresholds } = config;
        // thresolds triggers need to be updated for future use cases
        if (
          thresholds?.temperature !== undefined &&
          latestReading.temperature > thresholds.temperature
        ) {
          trigger = true;
        }

        if (
          thresholds?.soilMoisture !== undefined &&
          latestReading.soilMoisture < thresholds.soilMoisture
        ) {
          trigger = true;
        }

        if (
          thresholds?.humidity !== undefined &&
          latestReading.humidity > thresholds.humidity
        ) {
          trigger = true;
        }

        if (!trigger) continue;

        console.log(
          `⚠ ALERT for user ${config.userId} on device ${config.deviceId}`
        );

        // Save lastSent timestamp
        config.lastSent = new Date();
        await config.save();
      }
    } catch (err) {
      console.error("❌ Cron job failed:", err);
    }
  });
};
