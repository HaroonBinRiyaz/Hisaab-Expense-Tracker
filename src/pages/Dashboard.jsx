import React from "react";
import { Link, NavLink } from "react-router-dom";
import { Wallet, TrendingUp, TrendingDown } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";


const monthlyData =  [
    { month: "Mar", income: 2800, expense: 2100 },
    { month: "Apr", income: 3100, expense: 2400 },
    { month: "May", income: 2950, expense: 2600 },
    { month: "Jun", income: 3300, expense: 2200 },
    { month: "Jul", income: 3000, expense: 2800 },
    { month: "Aug", income: 3300, expense: 3400 },
];

const categoryData = [
    { name: "Food", value: 1200, color: "#E07A5F" },
    { name: "Rent", value: 1000, color: "#3D5A80" },
    { name: "Transport", value: 450, color: "#81B29A" },
    { name: "Shopping", value: 500, color: "#F2CC8F" },
    { name: "Other", value: 250, color: "#BFA2DB" },
];

const transactions = [
    { id: 1, name: "Grocery Store", category: "Food", date: "Aug 14, 2026", amount: -84.50 },
    { id: 2, name: "Salary", category: "Income", date: "Aug 12, 2026", amount: 3300.00 },
    { id: 3, name: "Netflix", category: "Subscription", date: "Aug 10, 2026", amount: -15.99 },
    { id: 4, name: "Uber", category: "Transport", date: "Aug 9, 2026", amount: -22.30 },
    { id: 5, name: "Rent", category: "Housing", date: "Aug 1, 2026", amount: -1000.00 },
];

function Dashboard(){
    return(
        <div className="w-full min-h-screen bg-gray-50">
            <nav className="bg-white w-full h-16 flex flex-col md:flex-row justify-between items-center px-8 md:px-16 border-b border-gray-100 sticky top-0 z-50">
                <Link to="/" className="text-gray-900 font-semibold text-lg tracking-tight">
                    Hisaab <span className="text-gray-400 font-normal text-sm">حساب</span>
                </Link>
                <div className="flex items-center gap-8">

                    <div className="flex gap-6">
                        

            <div className="flex gap-6">
                <NavLink 
                    to="/dashboard" 
                    className={({ isActive }) =>
                        `text-sm transition-all duration-200 ${
                            isActive 
                                ? "text-emerald-700 font-semibold " 
                                : "text-gray-600 hover:text-emerald-700 hover:underline underline-offset-4"
                        }`
                    }
                >
                    Dashboard
                </NavLink>

                <NavLink 
                    to="/transactions" 
                    className={({ isActive }) =>
                        `text-sm transition-all duration-200 ${
                            isActive 
                                ? "text-emerald-700 font-semibold" 
                                : "text-gray-600 hover:text-emerald-700 hover:underline underline-offset-4"
                        }`
                    }
                >
                    Transactions
                </NavLink>

                <NavLink 
                    to="/balanceSheet" 
                    className={({ isActive }) =>
                        `text-sm transition-all duration-200 ${
                            isActive 
                                ? "text-emerald-700 font-semibold " 
                                : "text-gray-600 hover:text-emerald-700 hover:underline underline-offset-4"
                        }`
                    }
                >
                    Balance Sheet
                </NavLink>
            </div>

                    </div>

                    <Link 
                        to="/login" 
                        className="md:text-sm md:font-medium text-white bg-emerald-600 hover:bg-emerald-700 px-2 py-0.5 rounded-sm text-xs font-normal
                        md:px-5 md:py-2 md:rounded-full transition-colors duration-200"
                    >
                        Logout
                    </Link>
                </div>
            </nav>

            <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center gap-4 px-8 md:px-16 py-10">
                <div className="flex gap-2 flex-col">
                    <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-gray-900 leading-[1.1]">
                        Good morning, <span className="text-emerald-700">Haroon</span> 👋
                    </h1>
                    <h2 className="text-base md:text-lg text-gray-500 font-normal">
                        Here's your <span className="text-emerald-700 font-medium">Hisaab</span> overview
                    </h2>
                </div>
                <div className="text-sm text-gray-500 font-medium bg-white border border-gray-100 px-4 py-2 rounded-full shrink-0">
                    August 2026
                </div>
            </div>

            {/* display card section */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-5 px-8 md:px-16 pb-16">
                <div className="bg-white border border-gray-100 shadow-[0_2px_20px_rgba(0,0,0,0.04)] flex flex-col gap-4 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                        <h1 className="text-sm font-medium text-gray-500">Total Balance</h1>
                        <div className="bg-gray-100 text-gray-600 p-2 rounded-full">
                            <Wallet size={18} />
                        </div>
                    </div>
                    <h2 className="text-3xl font-semibold text-gray-900">$3,400</h2>
                </div>

                <div className="bg-white border border-gray-100 shadow-[0_2px_20px_rgba(0,0,0,0.04)] flex flex-col gap-4 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                        <h1 className="text-sm font-medium text-emerald-700">Income</h1>
                        <div className="bg-emerald-50 text-emerald-600 p-2 rounded-full">
                            <TrendingUp size={18} />
                        </div>
                    </div>
                    <h2 className="text-3xl font-semibold text-gray-900">$3,300</h2>
                </div>

                <div className="bg-white border border-gray-100 shadow-[0_2px_20px_rgba(0,0,0,0.04)] flex flex-col gap-4 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                        <h1 className="text-sm font-medium text-red-500">Expense</h1>
                        <div className="bg-red-50 text-red-500 p-2 rounded-full">
                            <TrendingDown size={18} />
                        </div>
                    </div>
                    <h2 className="text-3xl font-semibold text-gray-900">$3,400</h2>
                </div>
            </div>

            {/* middle graphs and pie chart */}



{/* // --- Graphs + Pie chart section --- */}
<div className="w-full flex flex-col lg:flex-row gap-5 px-8 md:px-16 pb-8">
    <div className="w-full lg:w-3/5 bg-white border border-gray-100 shadow-[0_2px_20px_rgba(0,0,0,0.04)] rounded-2xl p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-1">Income vs Expense</h3>
        <p className="text-xs text-gray-400 mb-4">Last 6 months</p>
        <ResponsiveContainer width="100%" height={240}>
            <BarChart data={monthlyData} barGap={4}>
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                <Tooltip 
                    contentStyle={{ borderRadius: "10px", border: "1px solid #f3f4f6", fontSize: "13px" }}
                    cursor={{ fill: "#f9fafb" }}
                />
                <Bar dataKey="income" fill="#10b981" radius={[6, 6, 0, 0]} />
                <Bar dataKey="expense" fill="#fca5a5" radius={[6, 6, 0, 0]} />
            </BarChart>
        </ResponsiveContainer>
        <div className="flex items-center gap-5 mt-2">
            <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-xs text-gray-500">Income</span>
            </div>
            <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-300" />
                <span className="text-xs text-gray-500">Expense</span>
            </div>
        </div>
    </div>

    <div className="w-full lg:w-2/5 bg-white border border-gray-100 shadow-[0_2px_20px_rgba(0,0,0,0.04)] rounded-2xl p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-1">Spending by Category</h3>
        <p className="text-xs text-gray-400 mb-4">This month</p>
        <ResponsiveContainer width="100%" height={200}>
            <PieChart>
                <Pie
                    data={categoryData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={2}
                >
                    {categoryData.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                    ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid #f3f4f6", fontSize: "13px" }} />
            </PieChart>
        </ResponsiveContainer>
        <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-2">
            {categoryData.map((cat) => (
                <div key={cat.name} className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                    <span className="text-xs text-gray-500">{cat.name}</span>
                </div>
            ))}
        </div>
    </div>
</div>

{/* // --- Recent transactions section --- */}
    <div className="w-full px-8 md:px-16 pb-16">
        <div className="bg-white border border-gray-100 shadow-[0_2px_20px_rgba(0,0,0,0.04)] rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-900">Recent Transactions</h3>
                <Link to="/transactions" className="text-xs font-medium text-emerald-700 hover:text-emerald-800 hover:underline underline-offset-4">
                    View all
                </Link>
            </div>

            <div className="flex flex-col">
                <div className="grid grid-cols-[4fr_1fr_1fr_1fr] gap-4 text-xs font-medium text-gray-400 uppercase tracking-wide pb-3 border-b border-gray-100">
                    <span>Name</span>
                    <span>Category</span>
                    <span className="hidden sm:block">Date</span>
                    <span className="text-right">Amount</span>
                </div>

                {transactions.map((tx) => (
                    <div key={tx.id} className="grid grid-cols-[4fr_1fr_1fr_1fr] gap-4 items-center py-3.5 border-b border-gray-50 last:border-0">
                        
                        <span className="text-sm text-gray-900 font-medium">{tx.name}</span>
                        <span className="text-xs text-gray-500 bg-gray-50 px-2.5 py-1 rounded-full w-fit">{tx.category}</span>
                        <span className="hidden sm:block text-sm text-gray-400">{tx.date}</span>
                        <span className={`text-sm font-semibold text-right ${tx.amount > 0 ? "text-emerald-600" : "text-red-600"}`}>
                            {tx.amount > 0 ? "+" : ""}{tx.amount.toFixed(2)}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    </div>
</div>
    )
}

export default Dashboard