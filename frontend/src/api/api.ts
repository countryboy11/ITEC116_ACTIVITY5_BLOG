import axios, { AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from "axios";

// 🟢 1. Create a shared axios instance
const api: AxiosInstance = axios.create({
  baseURL: "http://localhost:5000", // 👈 your NestJS backend URL
  headers: {
    "Content-Type": "application/json",
  },
});

// 🟡 2. Automatically attach JWT to every request
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem("token");
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 🔵 3. Typed request helper (optional, but helpful)
export const request = async <T>(promise: Promise<AxiosResponse<T>>): Promise<T> => {
  const response = await promise;
  return response.data;
};

// 🔴 4. Export for use in other files
export default api;
