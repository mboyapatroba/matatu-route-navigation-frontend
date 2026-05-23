import axiosInstance from "./axiosInstance";
import axios from "axios";

const BASE = "http://localhost:3000/api/auth";

export const authService = {
  // Register a new user
  register: (data) => axios.post(`${BASE}/register`, data),

  // Login
  login: (data) => axios.post(`${BASE}/login`, data),

  // Logout — send refreshToken in body
  logout: (refreshToken) =>
    axiosInstance.post("/auth/logout", { refreshToken }),

  // Refresh token
  refreshToken: (refreshToken) =>
    axios.post(`${BASE}/refresh-token`, { refreshToken }),
};
