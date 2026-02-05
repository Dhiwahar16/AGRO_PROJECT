import axios from "axios";

const API_URL = "http://localhost:5000/api/sensors/data";

/* ---- SIMULATED DEVICES ---- */

const DEVICES = ["DEV001", "DEV002", "DEV003"];

/* ---- RANDOM DATA GENERATOR ---- */

const randomBetween = (min, max) =>
  Math.round((Math.random() * (max - min) + min) * 10) / 10;

const generateReading = (deviceId) => ({
  deviceId,

  temperature: randomBetween(20, 40),
  humidity: randomBetween(40, 90),
  soilMoisture: randomBetween(20, 80),
  waterPH: randomBetween(5.5, 8),

  climate: ["sunny", "cloudy", "rainy"][
    Math.floor(Math.random() * 3)
  ]
});

/* ---- SEND DATA ---- */

const sendReading = async () => {
  for (const deviceId of DEVICES) {
    const payload = generateReading(deviceId);

    try {
      await axios.post(API_URL, payload);
      console.log(
        `📡 Sent from ${deviceId}:`,
        payload
      );
    } catch (err) {
      console.error(
        `❌ Failed for ${deviceId}:`,
        err.message
      );
    }
  }
};

// ---- RUN EVERY 30 SECONDS ---- 

setInterval(sendReading, 30 * 1000);

console.log("🚜 Sensor simulator started...");
