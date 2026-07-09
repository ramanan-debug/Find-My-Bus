import api from "./api";

export const searchTrips = async (source, destination) => {
  const response = await api.get("/search", {
    params: {
      source,
      destination,
    },
  });

  return response.data;
};