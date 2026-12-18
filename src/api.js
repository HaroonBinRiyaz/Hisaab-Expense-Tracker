const base = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

// Works whether the variable ends in /api or not
export const API = base.endsWith("/api") ? base : `${base}/api`;

export const getToken = () => localStorage.getItem("token");

export const authHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${getToken()}`,
});