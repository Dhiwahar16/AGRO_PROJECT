import { useState } from "react";
import { suggestCrop } from "../api/crops";

export default function Crops() {
  const [deviceId, setDeviceId] = useState("DEV001");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSuggest = async () => {
    setLoading(true);
    setResult(null);

    try {
      const data = await suggestCrop(deviceId);
      setResult(data);
    } catch (err) {
      alert("Failed to fetch crop suggestion");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Crop Recommendation</h1>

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

      <button
        onClick={handleSuggest}
        disabled={loading}
        style={{ marginLeft: 10 }}
      >
        {loading ? "Analyzing..." : "Suggest Crop"}
      </button>

      {result && (
        <div style={{ marginTop: 20 }}>
          <h2>Suggested Crops</h2>
          <ul>
            {result.crops.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>

          <h3>Reasons</h3>
          <ul>
            {result.reasons.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>

          <h3>Advantages</h3>
          <ul>
            {result.advantages.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>

          <h3>Drawbacks</h3>
          <ul>
            {result.drawbacks.map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>

          <p>
            <strong>Confidence:</strong>{" "}
            {(result.confidence * 100).toFixed(0)}%
          </p>
        </div>
      )}
    </div>
  );
}
