import React, { useState } from "react";
import { Link, NavLink, useOutletContext } from "react-router-dom";
import { Receipt, TrendingUp, TrendingDown, HandCoins, Search, Plus, X, Trash2 } from "lucide-react";
import { API, authHeaders } from "../api";

// Shared by the header and every row so columns always line up (sm and up).
// Below sm, rows collapse to: description | amount | delete
const ROW_GRID = "grid grid-cols-[1fr_auto_auto] sm:grid-cols-[3fr_1.2fr_1.2fr_1fr_auto] gap-3 sm:gap-4";

function Transactions() {
    const { transactions, setTransactions } = useOutletContext();
    const [showForm, setShowForm] = useState(false);
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [customCategory, setCustomCategory] = useState("");
    const [date, setDate] = useState("");
    const [amount, setAmount] = useState("");
    const [type, setType] = useState("Income");

    const [search, setSearch] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("All Categories");
    const [typeFilter, setTypeFilter] = useState("All Types");

    const totalIncome = transactions
        .filter((tx) => tx.type === "Income")
        .reduce((total, tx) => total + tx.amount, 0);

    const totalExpenses = transactions
        .filter((tx) => tx.type === "Expense")
        .reduce((total, tx) => total + tx.amount, 0);

    const categories = [...new Set(transactions.map((tx) => tx.category))];

    const netSaving = totalIncome - totalExpenses;

    const HandleSubmit = async (e) => {
        e.preventDefault();

        const newTransaction = {
            name: description,
            category: category === "custom" ? customCategory : category,
            type: type,
            date: date,
            amount: Number(amount),
        };

        try {
            const res = await fetch(`${API}/transactions`, {
                method: "POST",
                headers: authHeaders(),
                body: JSON.stringify(newTransaction),
            });

            if (!res.ok) {
                const err = await res.json();
                alert(err.message);
                return;
            }

            const saved = await res.json();
            setTransactions([saved, ...transactions]);

            setDescription("");
            setCategory("");
            setType("Income");
            setDate("");
            setAmount("");
            setCustomCategory("");
            setShowForm(false);
        } catch (err) {
            console.error("Failed to save:", err);
        }
    };

    const handleDelete = async (id) => {
        try {
            const res = await fetch(`${API}/transactions/${id}`, {
                method: "DELETE",
                headers: authHeaders(),
            });
            if (!res.ok) return;
            setTransactions(transactions.filter((tx) => tx.id !== id));
        } catch (err) {
            console.error("Failed to delete:", err);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
    };

    const filteredTransactions = transactions.filter((tx) => {
        const matchesSearch = (tx.name || "").toLowerCase().includes(search.toLowerCase());
        const matchesCategory = categoryFilter === "All Categories" || tx.category === categoryFilter;
        const matchesType = typeFilter === "All Types" || tx.type === typeFilter;
        return matchesSearch && matchesCategory && matchesType;
    });

    const navLinkClass = ({ isActive }) =>
        `text-xs sm:text-sm transition-all duration-200 ${
            isActive
                ? "text-emerald-700 font-semibold"
                : "text-gray-600 hover:text-emerald-700 hover:underline underline-offset-4"
        }`;

    return (
        <div className="w-full min-h-screen bg-gray-50">
            {/* Navbar */}
            <nav className="bg-white w-full h-16 flex flex-row justify-between items-center gap-3 px-4 sm:px-8 md:px-16 border-b border-gray-100 sticky top-0 z-40">
                <Link to="/dashboard" className="text-gray-900 font-semibold text-base sm:text-lg tracking-tight shrink-0">
                    Hisaab <span className="text-gray-400 font-normal text-xs sm:text-sm">حساب</span>
                </Link>

                <div className="flex items-center gap-3 sm:gap-6 md:gap-8">
                    <NavLink to="/dashboard" className={navLinkClass}>Dashboard</NavLink>
                    <NavLink to="/transactions" className={navLinkClass}>Transactions</NavLink>

                    <Link
                        to="/login"
                        onClick={handleLogout}
                        className="text-xs sm:text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full transition-colors duration-200"
                    >
                        Logout
                    </Link>
                </div>
            </nav>

            {/* Page header card */}
            <div className="bg-white border mt-4 sm:mt-6 mb-5 mx-4 sm:mx-8 md:mx-16 rounded-2xl border-gray-100 shadow-[0_2px_20px_rgba(0,0,0,0.04)]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-8 md:p-10">
                    <div>
                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 leading-[1.1]">
                            Transactions
                        </h1>
                        <h2 className="text-sm text-gray-500 font-normal mt-1">
                            Manage all of your <span className="text-emerald-700 font-medium">Hisaab</span>
                        </h2>
                    </div>
                    <button
                        className="flex items-center justify-center gap-1.5 w-full sm:w-auto whitespace-nowrap text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 px-5 py-2.5 rounded-full shadow-sm shadow-emerald-200 transition-all duration-200"
                        onClick={() => setShowForm(true)}
                    >
                        <Plus size={16} strokeWidth={2.5} />
                        Add Transaction
                    </button>
                </div>
            </div>

            {/* Modal overlay */}
            {showForm && (
                <div
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                    onClick={() => setShowForm(false)}
                >
                    <div
                        className="bg-white rounded-2xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto p-5 sm:p-6"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-lg font-semibold text-gray-900">Add Transaction</h2>
                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                className="text-gray-400 hover:text-gray-700 transition-colors duration-200"
                                aria-label="Close"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form className="flex flex-col gap-4" onSubmit={HandleSubmit}>
                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs font-medium text-gray-600">Description</label>
                                <input
                                    type="text"
                                    required
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="e.g. Grocery shopping"
                                    className="w-full border border-gray-200 focus:border-emerald-700 rounded-lg px-4 py-2.5 text-sm outline-none transition-colors duration-200"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs font-medium text-gray-600">Amount</label>
                                <input
                                    type="number"
                                    required
                                    min="0"
                                    step="0.01"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    placeholder="0.00"
                                    className="w-full border border-gray-200 focus:border-emerald-700 rounded-lg px-4 py-2.5 text-sm outline-none transition-colors duration-200"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs font-medium text-gray-600">Category</label>
                                <select
                                    required
                                    className="w-full border border-gray-200 focus:border-emerald-700 rounded-lg px-4 py-2.5 text-sm text-gray-600 outline-none transition-colors duration-200"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                >
                                    <option value="">Select category</option>
                                    <option value="Transport">Transport</option>
                                    <option value="Food">Food</option>
                                    <option value="Housing">Housing</option>
                                    <option value="Entertainment">Entertainment</option>
                                    <option value="Income">Income</option>
                                    <option value="custom">Add custom category</option>
                                </select>
                                {category === "custom" && (
                                    <input
                                        type="text"
                                        required
                                        placeholder="Enter your category"
                                        value={customCategory}
                                        onChange={(e) => setCustomCategory(e.target.value)}
                                        className="w-full border border-gray-200 focus:border-emerald-700 rounded-lg px-4 py-2.5 text-sm outline-none transition-colors duration-200"
                                    />
                                )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-xs font-medium text-gray-600">Type</label>
                                    <select
                                        className="w-full border border-gray-200 focus:border-emerald-700 rounded-lg px-4 py-2.5 text-sm text-gray-600 outline-none transition-colors duration-200"
                                        value={type}
                                        onChange={(e) => setType(e.target.value)}
                                    >
                                        <option>Income</option>
                                        <option>Expense</option>
                                    </select>
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label className="text-xs font-medium text-gray-600">Date</label>
                                    <input
                                        type="date"
                                        required
                                        value={date}
                                        onChange={(e) => setDate(e.target.value)}
                                        className="w-full border border-gray-200 focus:border-emerald-700 rounded-lg px-4 py-2.5 text-sm outline-none transition-colors duration-200"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-lg text-sm font-medium transition-colors duration-200 mt-2"
                            >
                                Save Transaction
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Stat cards */}
            <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 px-4 sm:px-8 md:px-16 pb-5 sm:pb-8">
                <div className="bg-white border border-gray-100 shadow-[0_2px_20px_rgba(0,0,0,0.04)] flex flex-col gap-3 sm:gap-4 rounded-2xl p-4 sm:p-6 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                        <h1 className="text-xs sm:text-sm font-medium text-gray-500">Total Transactions</h1>
                        <div className="bg-gray-100 text-gray-600 p-1.5 sm:p-2 rounded-full shrink-0">
                            <Receipt size={16} />
                        </div>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 break-words">{transactions.length}</h2>
                </div>

                <div className="bg-white border border-gray-100 shadow-[0_2px_20px_rgba(0,0,0,0.04)] flex flex-col gap-3 sm:gap-4 rounded-2xl p-4 sm:p-6 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                        <h1 className="text-xs sm:text-sm font-medium text-emerald-700">Total Income</h1>
                        <div className="bg-emerald-50 text-emerald-600 p-1.5 sm:p-2 rounded-full shrink-0">
                            <TrendingUp size={16} />
                        </div>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 break-words">{totalIncome.toFixed(2)}</h2>
                </div>

                <div className="bg-white border border-gray-100 shadow-[0_2px_20px_rgba(0,0,0,0.04)] flex flex-col gap-3 sm:gap-4 rounded-2xl p-4 sm:p-6 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                        <h1 className="text-xs sm:text-sm font-medium text-red-500">Total Expenses</h1>
                        <div className="bg-red-50 text-red-500 p-1.5 sm:p-2 rounded-full shrink-0">
                            <TrendingDown size={16} />
                        </div>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 break-words">{totalExpenses.toFixed(2)}</h2>
                </div>

                <div className="bg-white border border-gray-100 shadow-[0_2px_20px_rgba(0,0,0,0.04)] flex flex-col gap-3 sm:gap-4 rounded-2xl p-4 sm:p-6 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                        <h1 className="text-xs sm:text-sm font-medium text-emerald-700">Net Saving</h1>
                        <div className="bg-emerald-50 text-emerald-600 p-1.5 sm:p-2 rounded-full shrink-0">
                            <HandCoins size={16} />
                        </div>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 break-words">{netSaving.toFixed(2)}</h2>
                </div>
            </div>

            {/* Transactions list */}
            <div className="p-4 sm:p-6 md:p-10 bg-white rounded-2xl mx-4 sm:mx-8 md:mx-16 mb-10 border border-gray-100 shadow-[0_2px_20px_rgba(0,0,0,0.04)]">
                {/* Search + filters */}
                <div className="flex flex-col sm:flex-row gap-3 pb-5 sm:pb-6">
                    <div className="relative flex-1 min-w-0">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="search"
                            placeholder="Search transactions..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full border border-gray-200 focus:border-emerald-600 rounded-lg pl-9 pr-4 py-2.5 text-sm outline-none transition-colors duration-200"
                        />
                    </div>

                    <div className="grid grid-cols-2 sm:flex gap-3">
                        <select
                            className="w-full sm:w-auto border border-gray-200 focus:border-emerald-600 rounded-lg px-3 sm:px-4 py-2.5 text-sm text-gray-600 outline-none transition-colors duration-200"
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                        >
                            <option>All Categories</option>
                            {categories.map((cat) => (
                                <option key={cat} value={cat}>
                                    {cat}
                                </option>
                            ))}
                        </select>

                        <select
                            className="w-full sm:w-auto border border-gray-200 focus:border-emerald-600 rounded-lg px-3 sm:px-4 py-2.5 text-sm text-gray-600 outline-none transition-colors duration-200"
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                        >
                            <option>All Types</option>
                            <option>Income</option>
                            <option>Expense</option>
                        </select>
                    </div>
                </div>

                {/* Table header (hidden on phones) */}
                <div className={`hidden sm:grid ${ROW_GRID} text-xs font-medium text-gray-400 uppercase tracking-wide pb-3 border-b border-gray-100`}>
                    <span>Description</span>
                    <span>Category</span>
                    <span>Date</span>
                    <span className="text-right">Amount</span>
                    <span className="w-4" />
                </div>

                {/* Rows */}
                <div className="flex flex-col">
                    {filteredTransactions.length === 0 && (
                        <p className="text-sm text-gray-400 text-center py-10">No transactions found.</p>
                    )}

                    {filteredTransactions.map((tx) => (
                        <div
                            key={tx.id}
                            className={`${ROW_GRID} items-center py-3.5 border-b border-gray-50 last:border-0`}
                        >
                            {/* Description (+ category and date underneath on phones) */}
                            <div className="min-w-0">
                                <p className="text-sm text-gray-900 font-medium truncate">{tx.name}</p>
                                <p className="sm:hidden text-xs text-gray-400 truncate mt-0.5">
                                    {tx.category} · {tx.date}
                                </p>
                            </div>

                            <span className="hidden sm:block text-xs text-gray-500 bg-gray-50 px-2.5 py-1 rounded-full w-fit max-w-full truncate">
                                {tx.category}
                            </span>

                            <span className="hidden sm:block text-sm text-gray-400">{tx.date}</span>

                            <span
                                className={`text-sm font-semibold text-right whitespace-nowrap ${
                                    tx.type === "Income" ? "text-emerald-600" : "text-red-600"
                                }`}
                            >
                                {tx.type === "Income" ? "+" : "-"}
                                {tx.amount.toFixed(2)}
                            </span>

                            <button
                                type="button"
                                onClick={() => handleDelete(tx.id)}
                                aria-label="Delete transaction"
                                className="text-gray-400 hover:text-red-500 hover:scale-110 active:scale-90 transition-all duration-200 p-1"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Transactions;