import { useState } from "react";
import SensorChart from "../components/charts/SensorChart";
import { useSensors } from "../hooks/useSensors";

export default function Dashboard() {
  const [deviceId, setDeviceId] = useState("DEV001");

  const { data, loading } = useSensors(deviceId);

  return (
    <div style={{ padding: 20 }}>
      <h1>Smart Agriculture Dashboard</h1>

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

      {loading && <p>Loading...</p>}

      {!loading && data.length > 0 && (
        <SensorChart data={data} />
      )}

      {!loading && data.length === 0 && (
        <p>No data available</p>
      )}
    </div>
  );
}
