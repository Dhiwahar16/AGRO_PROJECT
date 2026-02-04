import express from "express";
import { suggestCrop } from "../controllers/crop.controller.js";

const router = express.Router();

router.post("/suggest", suggestCrop);

export default router;
