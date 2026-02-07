import { useDevices } from "../hooks/useDevices";

export default function Devices() {
  const { devices, loading } = useDevices();

  return (
    <div style={{ padding: 20 }}>
      <h1>Connected Devices</h1>

      {loading && <p>Loading...</p>}

      {!loading && devices.length === 0 && (
        <p>No devices found.</p>
      )}

      {!loading && devices.length > 0 && (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse"
          }}
        >
          <thead>
            <tr>
              <th>Device ID</th>
              <th>Status</th>
              <th>Last Seen</th>
            </tr>
          </thead>

          <tbody>
            {devices.map((d) => (
              <tr key={d._id}>
                <td>{d.deviceId}</td>
                <td>{d.status}</td>
                <td>
                  {d.lastSeen
                    ? new Date(d.lastSeen).toLocaleString()
                    : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
