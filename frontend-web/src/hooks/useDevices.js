import { useEffect, useState } from "react";
import { fetchDevices } from "../api/devices";

export const useDevices = () => {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await fetchDevices();
      setDevices(data);
      setLoading(false);
    };

    load();

    const interval = setInterval(load, 20000);

    return () => clearInterval(interval);
  }, []);

  return { devices, loading };
};
