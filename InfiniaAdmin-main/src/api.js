import axios from "axios";
import { API_BASE } from "./config";

// Send the admin JWT with every request to our backend (NOT to Cloudinary).
axios.interceptors.request.use((cfg) => {
  const url = cfg.url || "";
  if (url.startsWith(API_BASE)) {
    const token = sessionStorage.getItem("token");
    if (token) {
      cfg.headers = cfg.headers || {};
      cfg.headers.Authorization = `Bearer ${token}`;
    }
  }
  return cfg;
});

// Expired / invalid token -> back to login instead of silently failing saves.
axios.interceptors.response.use(
  (res) => res,
  (err) => {
    const url = err?.config?.url || "";
    if (err?.response?.status === 401 && url.startsWith(API_BASE)) {
      sessionStorage.removeItem("token");
      localStorage.removeItem("isAuthenticated");
      window.location.reload();
    }
    return Promise.reject(err);
  }
);
