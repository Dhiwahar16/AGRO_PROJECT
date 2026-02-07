import { useEffect, useState } from "react";
import {
  createNotification,
  fetchNotifications
} from "../api/notifications";

export default function Notifications() {
  const [deviceId, setDeviceId] = useState("DEV001");
  const [intervalHours, setIntervalHours] = useState(24);

  const [temperature, setTemperature] = useState("");
  const [soilMoisture, setSoilMoisture] = useState("");
  const [humidity, setHumidity] = useState("");

  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadRules = async () => {
    const data = await fetchNotifications();
    setRules(data);
  };

  useEffect(() => {
    loadRules();
  }, []);

  const handleSave = async () => {
    setLoading(true);

    const payload = {
      userId: "USER1",
      deviceId,
      intervalHours,
      thresholds: {
        temperature:
          temperature === "" ? undefined : Number(temperature),
        soilMoisture:
          soilMoisture === "" ? undefined : Number(soilMoisture),
        humidity:
          humidity === "" ? undefined : Number(humidity)
      }
    };

    try {
      await createNotification(payload);
      await loadRules();

      alert("Notification rule saved!");
    } catch (err) {
      alert("Failed to save notification");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Notification Settings</h1>

      <h3>Create Alert</h3>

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

      <label>
        Interval (hours):
        <input
          type="number"
          value={intervalHours}
          onChange={(e) =>
            setIntervalHours(Number(e.target.value))
          }
        />
      </label>

      <h4>Thresholds</h4>

      <label>
        Temperature:
        <input
          type="number"
          value={temperature}
          onChange={(e) =>
            setTemperature(e.target.value)
          }
        />
      </label>

      <br />

      <label>
        Soil Moisture:
        <input
          type="number"
          value={soilMoisture}
          onChange={(e) =>
            setSoilMoisture(e.target.value)
          }
        />
      </label>

      <br />

      <label>
        Humidity:
        <input
          type="number"
          value={humidity}
          onChange={(e) =>
            setHumidity(e.target.value)
          }
        />
      </label>

      <br /><br />

      <button onClick={handleSave} disabled={loading}>
        {loading ? "Saving..." : "Save Notification"}
      </button>

      <hr />

      <h3>Existing Rules</h3>

      {rules.length === 0 && <p>No rules created yet.</p>}

      {rules.map((r) => (
        <div
          key={r._id}
          style={{
            border: "1px solid #ccc",
            padding: 10,
            marginBottom: 10
          }}
        >
          <p>
            <strong>Device:</strong> {r.deviceId}
          </p>

          <p>
            <strong>Interval:</strong> {r.intervalHours}h
          </p>

          <p>
            <strong>Thresholds:</strong>{" "}
            {JSON.stringify(r.thresholds)}
          </p>

          <p>
            <strong>Last Sent:</strong>{" "}
            {r.lastSent
              ? new Date(r.lastSent).toLocaleString()
              : "—"}
          </p>
        </div>
      ))}
    </div>
  );
}
