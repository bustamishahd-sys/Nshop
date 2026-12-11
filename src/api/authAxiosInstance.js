import axios from "axios";
import { useAuthStore } from "../store/useAuthStore";
import { useLanguageStore } from "../store/languageStore";

const authAxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASEURL,
  headers: {
    "Accept-Language": "en",
  },
});

authAxiosInstance.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    const language = useLanguageStore.getState().language;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    config.headers["Accept-Language"] = language;

    return config;
  },
  (error) => Promise.reject(error)
);

export default authAxiosInstance;