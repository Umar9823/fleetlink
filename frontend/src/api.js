import axios from "axios";

const API_BASE = "http://localhost:4000";

const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
});


api.interceptors.request.use((cfg) => {
  const token = localStorage.getItem("auth_token");
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

export default {
  // Bookings
  getBookings: (params) => api.get("/api/bookings", { params }), 
  createBooking: (payload) => api.post("/api/bookings", payload),
  deleteBooking: (id) => api.delete(`/api/bookings/${id}`),

  // Vehicles
  addVehicle: (payload) => api.post("/api/vehicles", payload),
  getVehicles: () => api.get("/api/vehicles"), 
  getAvailableVehicles: (params) => api.get("/api/vehicles/available", { params }),


};
