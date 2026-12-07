import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_EXPRESS_API_URL || "http://localhost:5000",
    headers: { "Content-Type": "application/json" }
});

// Automatically attach the Express JWT to protected API requests.
api.interceptors.request.use((config) => {
    const token = sessionStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

api.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
            sessionStorage.removeItem("token");
            if (window.location.pathname !== "/login") {
                window.location.assign("/login");
            }
        }
        return Promise.reject(error);
    },
);

export default api;
