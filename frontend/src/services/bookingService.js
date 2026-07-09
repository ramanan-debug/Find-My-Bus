import api from "./api";

export const getBookings = async (userId) => {
  const response = await api.get(`/bookings/${userId}`);
  return response.data;
};

export const bookSeat = async (bookingData) => {
  const response = await api.post("/bookings", bookingData);

  return response.data;
};