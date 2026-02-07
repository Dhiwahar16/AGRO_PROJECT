import { api } from "./client";

export const analyzeDisease = async (formData) => {
  const res = await api.post("/disease/analyze", formData, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });

  return res.data;
};
