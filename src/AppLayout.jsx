import { useState, useEffect } from "react";
import { Outlet, Navigate } from "react-router-dom";
import { API, getToken, authHeaders } from "./api";

function AppLayout() {
    const [transactions, setTransactions] = useState([]);
    const token = getToken();

    useEffect(() => {
        if (!token) return;
        const loadTransactions = async () => {
            try {
                const res = await fetch(`${API}/transactions`, { headers: authHeaders() });
                if (res.status === 401) {
                    localStorage.removeItem("token");
                    localStorage.removeItem("user");
                    window.location.href = "/login";
                    return;
                }
                const data = await res.json();
                setTransactions(Array.isArray(data) ? data : []);
            } catch (err) {
                console.error("Failed to load transactions:", err);
            }
        };
        loadTransactions();
    }, [token]);

    if (!token) return <Navigate to="/login" replace />;

    return <Outlet context={{ transactions, setTransactions }} />;
}

export default AppLayout;