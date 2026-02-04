import express from "express";
import { analyzeDisease } from "../controllers/disease.controller.js";
import { upload } from "../utils/upload.js";

const router = express.Router();

router.post(
  "/analyze",
  upload.single("image"),
  analyzeDisease
);

export default router;
