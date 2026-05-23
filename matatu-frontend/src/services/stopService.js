import axiosInstance from "./axiosInstance";

export const stopService = {
  // Get all stops with optional pagination
  getAll: (params = {}) => axiosInstance.get("/stops/get-stops", { params }),

  // Get a single stop by ID
  getById: (id) => axiosInstance.get(`/stops/get-single-stop/${id}`),

  // Create a new stop (admin only)
  create: (data) => axiosInstance.post("/stops/create-stop", data),

  // Update an existing stop (admin only)
  update: (id, data) => axiosInstance.put(`/stops/update-stop/${id}`, data),

  // Delete a stop (admin only)
  delete: (id) => axiosInstance.delete(`/stops/delete-stop/${id}`),
};
