import express from "express";
import Device from "../models/Device.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const devices = await Device.find();
  res.json(devices);
});

export default router;
