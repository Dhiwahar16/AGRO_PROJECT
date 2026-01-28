// sensor routes

import express from "express";
import {
  ingestSensorData,
  last24Hours,
} from "../controllers/sensor.controller.js";

const router = express.Router();

router.post("/data", ingestSensorData);
router.get("/last24h", last24Hours);

export default router;
