import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000", // your NestJS backend URL
});

// 🟢 Automatically attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // token saved by AuthContext
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
