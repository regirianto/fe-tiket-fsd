// lib/axios.js
import axios from "axios";

const httpClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api",
  timeout: 10000, // 10s timeout
  headers: {
    "Content-Type": "application/json",
  },
});

// Add request interceptor (e.g., add auth token)
httpClient.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => Promise.reject(error)
);

// Add response interceptor (e.g., global error handling)
httpClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error("httpClient Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default httpClient;
