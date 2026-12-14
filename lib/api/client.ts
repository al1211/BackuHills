import axios from "axios";

import { setupAuthInterceptors } from "@/lib/interceptors/auth.interceptors";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
console.log("API_BASE_URL:", API_BASE_URL);

if (!API_BASE_URL) {
  throw new Error("NEXT_PUBLIC_API_BASE_URL is not defined");
}

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
  timeout: 15000,
});

  setupAuthInterceptors(apiClient);


export default apiClient;