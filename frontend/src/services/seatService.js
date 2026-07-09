import api from "./api";

export const getSeats = async (tripId) => {
  const response = await api.get(`/seats/${tripId}`);
  return response.data;
};