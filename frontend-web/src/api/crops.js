import { api } from "./client";

export const suggestCrop = async (deviceId) => {
  const res = await api.post("/crops/suggest", {
    deviceId
  });
  return res.data;
};
