import axiosInstance from "./axiosInstance";

export const fareService = {
  // Get all fares
  getAll: (params = {}) => axiosInstance.get("/fares/get-fares", { params }),

  // Get fare for a specific route
  getByRoute: (routeId) =>
    axiosInstance.get(`/fares/get-fare-by-route/${routeId}`),

  // Create a new fare (admin only)
  create: (data) => axiosInstance.post("/fares/create-fare", data),

  // Update an existing fare (admin only)
  update: (id, data) => axiosInstance.put(`/fares/update-fare/${id}`, data),

  // Delete a fare (admin only)
  delete: (id) => axiosInstance.delete(`/fares/delete-fare/${id}`),
};
