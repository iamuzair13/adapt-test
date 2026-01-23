import { AUTH_TOKEN } from "@/constants/storage";
import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL + "/api",
  // withCredentials: true,
});

api.interceptors.request.use(
  (config) => {
    if (typeof window === "undefined") return config;
    try {
      const storedToken = localStorage.getItem(AUTH_TOKEN);
      if (storedToken) {
        const token = JSON.parse(storedToken);
        if (token && typeof token === "string") {
          config.headers.Authorization = `Bearer ${token}`;
        }
      }
    } catch (error) {
      console.error("Error reading auth token:", error);
    }
    // Ensure Content-Type is set for POST requests with body
    if (config.data && !config.headers["Content-Type"]) {
      config.headers["Content-Type"] = "application/json";
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
