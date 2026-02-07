import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

export default function SensorChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="timestamp"
          tickFormatter={(t) =>
            new Date(t).toLocaleTimeString()
          }
        />
        <YAxis />
        <Tooltip />
        <Legend />

        <Line
          type="monotone"
          dataKey="temperature"
        />

        <Line
          type="monotone"
          dataKey="humidity"
        />

        <Line
          type="monotone"
          dataKey="soilMoisture"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
