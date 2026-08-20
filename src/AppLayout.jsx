import { useState } from "react";
import { Outlet } from "react-router-dom";

function AppLayout() {

    const [transactions, setTransactions] = useState([]);

    return (
        <Outlet context = {{ transactions, setTransactions }} />
    );
}

export default AppLayout;