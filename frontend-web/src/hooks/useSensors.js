import { useEffect, useState } from "react";
import { fetchLast24h } from "../api/sensors";

export const useSensors = (deviceId) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!deviceId) return;

    const load = async () => {
      setLoading(true);
      const result = await fetchLast24h(deviceId);
      setData(result);
      setLoading(false);
    };

    load();

    const interval = setInterval(load, 30000);

    return () => clearInterval(interval);
  }, [deviceId]);

  return { data, loading };
};
