import axiosInstance from "./axiosInstance";

export const routeService = {
  // Get all active routes
  getAll: (params = {}) => axiosInstance.get("/routes/get-routes", { params }),

  // Get a single route by ID
  getById: (id) => axiosInstance.get(`/routes/get-single-route/${id}`),

  // Get route with coordinates for map display
  getWithCoordinates: (id) =>
    axiosInstance.get(`/routes/get-route-with-coordinates/${id}`),

  // Create a new route (admin only)
  create: (data) => axiosInstance.post("/routes/create-route", data),

  // Update an existing route (admin only)
  update: (id, data) => axiosInstance.put(`/routes/update-route/${id}`, data),

  // Delete a route (admin only)
  delete: (id) => axiosInstance.delete(`/routes/delete-route/${id}`),

  // Toggle route active/inactive status (admin only)
  toggleStatus: (id) => axiosInstance.patch(`/routes/toggle-route/${id}`),
};
