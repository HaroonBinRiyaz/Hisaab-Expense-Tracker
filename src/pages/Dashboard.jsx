import React from "react";
import { Link, NavLink, useOutletContext } from "react-router-dom";
import { Wallet, TrendingUp, TrendingDown } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
});
const categoryData = [];
function Dashboard(){
    const { transactions } = useOutletContext();
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    console.log(transactions);
    const categoryData = Object.entries(
    transactions
        .filter((tx) => tx.type === "Expense")
        .reduce((categories, tx) => {

            if (!categories[tx.category]) {
                categories[tx.category] = 0;
            }

            categories[tx.category] += tx.amount;

            return categories;

        }, {})
        ).map(([name, value]) => ({
            name,
            value,
        }));

    
    const totalIncome = transactions
    .filter((tx) => tx.type === "Income")
    .reduce((total, tx) => total + tx.amount, 0);

    const totalExpenses = transactions
    .filter((tx) => tx.type === "Expense")
    .reduce((total, tx) => total + tx.amount, 0);

    const netSaving = totalIncome - totalExpenses;

    const monthlyData = Object.values(
    transactions.reduce((months, tx) => {
        const month = tx.date.slice(0, 7);

        if (!months[month]) {
            months[month] = {
                month,
                income: 0,
                expense: 0
            };
        }

        if (tx.type === "Income") {
            months[month].income += tx.amount;
        } else {
            months[month].expense += tx.amount;
        }

        return months;
    }, {})
    

);


    return(
        <div className="w-full min-h-screen bg-gray-50">
            <nav className="bg-white w-full h-16 flex flex-col md:flex-row justify-between items-center px-8 md:px-16 border-b border-gray-100 sticky top-0 z-50">
                <Link to="/dashboard" className="text-gray-900 font-semibold text-lg tracking-tight">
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
            </div>

                    </div>

                    <Link 
                        to="/login" 
                        className="md:text-sm md:font-medium text-white bg-emerald-600 hover:bg-emerald-700 px-2 py-0.5 rounded-sm text-xs font-normal
                        md:px-5 md:py-2 md:rounded-full transition-colors duration-200"
                        onClick={() => {
                        localStorage.removeItem("token");
                        localStorage.removeItem("user");
                        }}
                    >
                        Logout
                    </Link>
                </div>
            </nav>

            <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center gap-4 px-8 md:px-16 py-10">
                <div className="flex gap-2 flex-col">
                    <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-gray-900 leading-[1.1]">
                        Hello, <span className="text-emerald-700 capitalize">{user.name}</span> 👋
                    </h1>
                    <h2 className="text-base md:text-lg text-gray-500 font-normal">
                        Here's your <span className="text-emerald-700 font-medium">Hisaab</span> overview
                    </h2>
                </div>
                <div className="text-sm text-gray-500 font-medium bg-white border border-gray-100 px-4 py-2 rounded-full shrink-0">
                    {today}
                </div>
            </div>

{/* GET THE CALCULATIONS CHECKED FIRST */}
            {/* display card section */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-5 px-8 md:px-16 pb-16">
                <div className="bg-white border border-gray-100 shadow-[0_2px_20px_rgba(0,0,0,0.04)] flex flex-col gap-4 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                        <h1 className="text-sm font-medium text-gray-500">Sum Total</h1>
                        <div className="bg-gray-100 text-gray-600 p-2 rounded-full">
                            <Wallet size={18} />
                        </div>
                    </div>
                    <h2 className="text-3xl font-semibold text-gray-900">{totalIncome.toFixed(2)}</h2>
                </div>

                <div className="bg-white border border-gray-100 shadow-[0_2px_20px_rgba(0,0,0,0.04)] flex flex-col gap-4 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                        <h1 className="text-sm font-medium text-emerald-700">Inhand</h1>
                        <div className="bg-emerald-50 text-emerald-600 p-2 rounded-full">
                            <TrendingUp size={18} />
                        </div>
                    </div>
                    <h2 className="text-3xl font-semibold text-gray-900">{netSaving.toFixed(2)}</h2>
                </div>

                <div className="bg-white border border-gray-100 shadow-[0_2px_20px_rgba(0,0,0,0.04)] flex flex-col gap-4 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                        <h1 className="text-sm font-medium text-red-500">Spent</h1>
                        <div className="bg-red-50 text-red-500 p-2 rounded-full">
                            <TrendingDown size={18} />
                        </div>
                    </div>
                    <h2 className="text-3xl font-semibold text-gray-900">{totalExpenses.toFixed(2)}</h2>
                </div>
            </div>

            {/* middle graphs and pie chart */}



{/* // --- Graphs + Pie chart section --- */}
<div className="w-full flex flex-col lg:flex-row gap-5 px-8 md:px-16 pb-8">
    <div className="w-full lg:w-3/5 bg-white border border-gray-100 shadow-[0_2px_20px_rgba(0,0,0,0.04)] rounded-2xl p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-1">Income vs Expense</h3>
        <p className="text-xs text-gray-400 mb-4">Recent</p>
        <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData} >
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
                        <span className={`text-sm font-semibold text-right ${tx.type === "Income" ? "text-emerald-600" : "text-red-600"}`}>
                            {tx.type === "Income" ? "+" : "-"}{tx.amount.toFixed(2)}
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