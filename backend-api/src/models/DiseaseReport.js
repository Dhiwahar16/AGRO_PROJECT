// disease detection history

import mongoose from "mongoose";

const diseaseSchema = new mongoose.Schema(
  {
    deviceId: String,

    imageUrl: String,
    diseaseName: String,

    confidence: Number,
  },
  { timestamps: true }
);

export default mongoose.model("DiseaseReport", diseaseSchema);
