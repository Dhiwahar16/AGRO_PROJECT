// disease detection history
import mongoose from "mongoose";

const diseaseSchema = new mongoose.Schema(
  {
    deviceId: {
      type: String,
      required: true,
      index: true
    },

    imageUrl: String,

    diseaseName: String,

    confidence: Number,

    source: {
      type: String,
      enum: ["AUTO", "MANUAL"],
      default: "MANUAL"
    }
  },
  { timestamps: true }
);

export default mongoose.model(
  "DiseaseReport",
  diseaseSchema
);
