// crop suggestion history

import mongoose from "mongoose";

const cropSchema = new mongoose.Schema(
  {
    deviceId: String,

    crops: [String],
    reasons: [String],
    advantages: [String],
    drawbacks: [String],

    confidence: Number,
  },
  { timestamps: true }
);

export default mongoose.model("CropSuggestion", cropSchema);
