export const API = import.meta.env.VITE_API_URL;

export const getToken = () => localStorage.getItem("token");

export const authHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${getToken()}`,
});