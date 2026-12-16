import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";


const API = import.meta.env.VITE_API_URL;
console.log("API URL:", API);

function AppLayout() {

    const [transactions, setTransactions] = useState([]);

    useEffect(() => {
        const loadTransactions = async () => {
            try {
                const res = await fetch(`${API}/transactions`);
                const data = await res.json();
                setTransactions(Array.isArray(data) ? data : []);
            } catch (err) {
                console.error("Failed to load transactions:", err);
            }
        };
        loadTransactions();
    }, []);

    return (
        <Outlet context = {{ transactions, setTransactions }} />
    );
}

export default AppLayout;