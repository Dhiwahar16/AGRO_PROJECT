import express from "express";
import Notification from "../models/Notification.js";

const router = express.Router();

router.post("/config", async (req, res) => {
  const config = await Notification.create(req.body);
  res.json(config);
});

router.get("/", async (req, res) => {
  const list = await Notification.find();
  res.json(list);
});

export default router;
