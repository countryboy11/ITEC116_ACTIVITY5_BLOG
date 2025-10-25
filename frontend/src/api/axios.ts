import axios, {
  AxiosInstance,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";

// 🟢 1. Create a shared axios instance
const api: AxiosInstance = axios.create({
  baseURL: "http://localhost:3000", // ✅ Your NestJS backend URL
  headers: {
    "Content-Type": "application/json",
  },
});

// 🟡 2. Automatically attach JWT token to all outgoing requests
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 🔴 3. Handle unauthorized (401) responses globally
api.interceptors.response.use(
  (response) => response, // pass through successful responses
  (error) => {
    if (error.response && error.response.status === 401) {
      // Remove invalid/expired token
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      // Optional: redirect to login page
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

// 🔵 4. Optional helper for typed requests
export const request = async <T>(
  promise: Promise<AxiosResponse<T>>
): Promise<T> => {
  const response = await promise;
  return response.data;
};

// 🟣 5. Export for use throughout the app
export default api;
