
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

export const api = axios.create({
    baseURL: API_BASE,
    withCredentials: true,
});

// Attach JWT token to every request
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// Return response data directly
api.interceptors.response.use(
    (res) => res.data,
    (error) => Promise.reject(error)
);

api.fileDownloadUrl = (fileId, inline = false) =>
    `${API_BASE}/api/files/${fileId}/download${inline ? "?inline=1" : ""}`;
