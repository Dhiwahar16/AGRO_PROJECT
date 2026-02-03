import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import sensorRoutes from "./routes/sensor.routes.js";
import deviceRoutes from "./routes/device.routes.js";
import { startNotificationJob } from "./jobs/notification.job.js";
import notificationRoutes from "./routes/notification.routes.js";


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

connectDB();
startNotificationJob();

app.use("/api/sensors", sensorRoutes);
app.use("/api/devices", deviceRoutes);


const PORT = process.env.PORT || 5000;

app.use("/api/notifications", notificationRoutes);

app.listen(PORT, () =>
  console.log(`Backend running on port ${PORT}`)
);
