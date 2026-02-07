import { api } from "./client";

export const fetchLast24h = async (deviceId) => {
  const res = await api.get(
    `/sensors/last24h?deviceId=${deviceId}`
  );
  return res.data;
};
