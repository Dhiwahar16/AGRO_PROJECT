import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "./config/db.js";

import sensorRoutes from "./routes/sensor.routes.js";
import deviceRoutes from "./routes/device.routes.js";
import cropRoutes from "./routes/crop.routes.js";
import notificationRoutes from "./routes/notification.routes.js";
import diseaseRoutes from "./routes/disease.routes.js";

import { startNotificationJob } from "./jobs/notification.job.js";

dotenv.config();

const app = express();

/* ---------------- PATH FIX FOR ES MODULE ---------------- */

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* ---------------- MIDDLEWARE ---------------- */

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

/* ---------------- STATIC FILES ---------------- */

app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

/* ---------------- ROUTES ---------------- */

app.use("/api/sensors", sensorRoutes);
app.use("/api/devices", deviceRoutes);
app.use("/api/crops", cropRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/disease", diseaseRoutes);

/* ---------------- HEALTH CHECK ---------------- */

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

/* ---------------- SERVER BOOTSTRAP ---------------- */

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    startNotificationJob();

    app.listen(PORT, () => {
      console.log(`🚀 Backend running on port ${PORT}`);
    });
  } catch (err) {
    console.error("❌ Server failed to start:", err);
    process.exit(1);
  }
};

startServer();
