import { api } from "./client";

export const createNotification = async (payload) => {
  const res = await api.post("/notifications/config", payload);
  return res.data;
};

export const fetchNotifications = async () => {
  const res = await api.get("/notifications");
  return res.data;
};
