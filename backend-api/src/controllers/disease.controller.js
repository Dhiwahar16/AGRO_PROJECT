import DiseaseReport from "../models/DiseaseReport.js";

// TEMP: mock ML detection
export const analyzeDisease = async (req, res) => {
  try {
    const { deviceId } = req.body;

    if (!deviceId) {
      return res
        .status(400)
        .json({ message: "deviceId required" });
    }

    // Image path from multer
    const imageUrl = req.file
      ? `/uploads/${req.file.filename}`
      : null;

    // --- STUB RESULT ---
    const diseaseName = "Leaf Blight";
    const confidence = 0.82;

    const record = await DiseaseReport.create({
      deviceId,
      imageUrl,
      diseaseName,
      confidence,
      source: "MANUAL"
    });

    res.json(record);
  } catch (err) {
    console.error("Disease Error:", err);
    res.status(500).json({ error: err.message });
  }
};
