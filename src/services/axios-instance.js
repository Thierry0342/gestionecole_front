import axios from "axios";
import { API_URL } from "../config/root/modules";

const axiosInstance = axios.create({
  baseURL: API_URL,
  withCredentials: false,
});

axiosInstance.interceptors.request.use((config) => {
  // Si tu as des tokens:
  // const token = localStorage.getItem('token');
  // if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

axiosInstance.interceptors.response.use(
  (r) => r,
  (err) => {
    // Tu peux centraliser les erreurs 401/403 ici
    return Promise.reject(err);
  }
);

export default axiosInstance;
