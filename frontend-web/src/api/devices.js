import { api } from "./client";

export const fetchDevices = async () => {
  const res = await api.get("/devices");
  return res.data;
};
