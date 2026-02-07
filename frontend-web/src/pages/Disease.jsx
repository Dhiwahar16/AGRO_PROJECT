import { useState } from "react";
import { analyzeDisease } from "../api/disease";

export default function Disease() {
  const [deviceId, setDeviceId] = useState("DEV001");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const handleSubmit = async () => {
    if (!file) {
      alert("Please select an image");
      return;
    }

    const formData = new FormData();
    formData.append("deviceId", deviceId);
    formData.append("image", file);

    setLoading(true);
    setResult(null);

    try {
      const data = await analyzeDisease(formData);
      setResult(data);
    } catch (err) {
      alert("Disease analysis failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Crop Disease Detection</h1>

      <label>
        Device:
        <select
          value={deviceId}
          onChange={(e) =>
            setDeviceId(e.target.value)
          }
        >
          <option value="DEV001">DEV001</option>
          <option value="DEV002">DEV002</option>
          <option value="DEV003">DEV003</option>
        </select>
      </label>

      <br /><br />

      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
      />

      <br /><br />

      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Analyzing..." : "Upload & Analyze"}
      </button>

      {preview && (
        <div style={{ marginTop: 20 }}>
          <h3>Preview</h3>
          <img
            src={preview}
            alt="preview"
            width="250"
          />
        </div>
      )}

      {result && (
        <div style={{ marginTop: 20 }}>
          <h2>Result</h2>

          <p>
            <strong>Disease:</strong>{" "}
            {result.diseaseName}
          </p>

          <p>
            <strong>Confidence:</strong>{" "}
            {(result.confidence * 100).toFixed(0)}%
          </p>

          {result.imageUrl && (
            <img
              src={`http://localhost:5000${result.imageUrl}`}
              alt="uploaded"
              width="250"
            />
          )}
        </div>
      )}
    </div>
  );
}
