import axios from "axios";

const serverBaseUrl = [
  "https://",
  "blood-donation-application-server-alpha",
  ".vercel.app/api",
].join("");

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || serverBaseUrl,
  withCredentials: true,
});

axiosInstance.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("blood_access_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error),
);

export default axiosInstance;
