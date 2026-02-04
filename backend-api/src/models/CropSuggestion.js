// crop suggestion history

import mongoose from "mongoose";

const cropSuggestionSchema = new mongoose.Schema(
  {
    deviceId: {
      type: String,
      required: true,
      index: true
    },

    crops: [String],

    reasons: [String],

    advantages: [String],

    drawbacks: [String],

    confidence: Number
  },
  { timestamps: true }
);

export default mongoose.model(
  "CropSuggestion",
  cropSuggestionSchema
);
