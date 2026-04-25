// frontend/lib/api.ts
import axios from "axios";

const BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export const api = axios.create({ baseURL: BASE });

api.interceptors.request.use((config) => {
    const token = typeof window !== "undefined"
        ? localStorage.getItem("token")
        : null;
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

api.interceptors.response.use(
    (r) => r,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("token");
            window.location.href = "/";
        }
        return Promise.reject(error);
    },
);

export const authApi = {
    login: (password: string) =>
        api.post("/api/auth/login", { password }).then((r) => r.data),
};

export const systemApi = {
    status:   ()       => api.get("/api/system/status").then((r) => r.data),
    stocks:   ()       => api.get("/api/system/stocks").then((r) => r.data),
    stock:    (s: string) => api.get(`/api/system/stocks/${s}`).then((r) => r.data),
    halt:     ()       => api.post("/api/system/halt").then((r) => r.data),
    resume:   ()       => api.post("/api/system/resume").then((r) => r.data),
    emergency:()       => api.post("/api/system/emergency-close").then((r) => r.data),
    setToken: (t: string) =>
        api.post("/api/system/zerodha-token", { access_token: t }).then((r) => r.data),
};

export const tradesApi = {
    list:  (limit = 50) => api.get(`/api/trades?limit=${limit}`).then((r) => r.data),
    open:  ()           => api.get("/api/trades/open").then((r) => r.data),
    close: (id: string) => api.post(`/api/trades/${id}/close`).then((r) => r.data),
};

export const signalsApi = {
    list: (limit = 100) => api.get(`/api/signals?limit=${limit}`).then((r) => r.data),
};

export const analyticsApi = {
    daily:   (days = 30) => api.get(`/api/analytics/daily?days=${days}`).then((r) => r.data),
    summary: ()          => api.get("/api/analytics/summary").then((r) => r.data),
};