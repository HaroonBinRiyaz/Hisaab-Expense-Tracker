import React, { useState, useId } from "react";
import { Link, NavLink } from "react-router-dom";
import { Receipt, TrendingUp, TrendingDown, HandCoins, Search, Plus, X, Trash2 } from "lucide-react";



const transactions = [
    { id: 1, name: "Grocery Store", note: "Weekly groceries", category: "Food", date: "Aug 14, 2026", amount: -84.50 },
    { id: 2, name: "Salary", note: "Monthly salary credit", category: "Income", date: "Aug 12, 2026", amount: 3300.00 },
    { id: 3, name: "Netflix", note: "Monthly subscription", category: "Subscription", date: "Aug 10, 2026", amount: -15.99 },
    { id: 4, name: "Uber", note: "Ride to airport", category: "Transport", date: "Aug 9, 2026", amount: -22.30 },
    { id: 5, name: "Rent", note: "August rent payment", category: "Housing", date: "Aug 1, 2026", amount: -1000.00 },
];

function Transactions(){
    const [transactions, setTransactions] = useState([])
    const [showForm, setShowForm] = useState(false);
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [date, setDate] = useState("");
    const [amount, setAmount] = useState("");
    const [type, setType] = useState("Income")
    const id = useId();

    const totalIncome = transactions
    .filter((tx) => tx.type === "Income")
    .reduce((total, tx) => total + tx.amount, 0);

    const totalExpenses = transactions
    .filter((tx) => tx.type === "Expense")
    .reduce((total, tx) => total + tx.amount, 0);

const netSaving = totalIncome - totalExpenses;

    const HandleSubmit = (e) => {
        e.preventDefault()
        const newTransaction = {
        id: crypto.randomUUID(),
        name: description,
        category: category,
        type: type,
        date: date,
        amount: Number(amount)
    }
        setTransactions([
            ...transactions,
            newTransaction
        ])

        setDescription("")
        setCategory("")
        setType("")
        setDate("")
        setAmount("")

        // close the popup
        setShowForm(false)


    }

    const handleDelete = (id) => {
        const newTransactions = (transactions.filter((tx) => tx.id !== id))
        setTransactions(newTransactions)
    }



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
            <div className="bg-white border m-3 rounded-2xl border-gray-100 shadow-[0_2px_20px_rgba(0,0,0,0.04)] mx-16 ">
                <div className="flex justify-between px-10 py-10" >
                    <div>
                        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 leading-[1.1]">Transactions</h1>
                        <h2 className="text-base md:text-sm text-gray-500 font-normal ml-1"> Manage All of your <span className="text-emerald-700 font-medium">Hisaab</span></h2>
                    </div>
                    <button  className="text-sm shadow-2xl font-normal text-white bg-emerald-600 hover:bg-emerald-700 px-6 py-0.5 rounded transition-colors duration-200"
                    onClick =  {()=>setShowForm(true)}
                    ><span className="text-lg"
                     >+ </span>
                    
                    Add Transactions
                    </button>
                </div>
                

            {/* Modal overlay */}
            {showForm && (
                <div 
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                    onClick={() => setShowForm(false)}
                >
                    <div 
                        className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-semibold text-gray-900">Add Transaction</h2>
                            <button 
                                onClick={() => setShowForm(false)}
                                className="text-gray-400 hover:text-gray-700 transition-colors duration-200"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form className="flex flex-col gap-4" onSubmit={HandleSubmit}>
                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs font-medium text-gray-600">Description</label>
                                <input 
                                    type="text" 
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="e.g. Grocery shopping"
                                    className="border border-gray-200 focus:border-emerald-700 rounded-lg px-4 py-2.5 text-sm outline-none transition-colors duration-200"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs font-medium text-gray-600">Amount</label>
                                <input 
                                    type="number" 
                                    value={amount}
                                    onChange={(e)=>setAmount(e.target.value)}
                                    placeholder="0.00"
                                    className="border border-gray-200 focus:border-emerald-700 rounded-lg px-4 py-2.5 text-sm outline-none transition-colors duration-200"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs font-medium text-gray-600">Category</label>
                                <select className="border border-gray-200 focus:border-emerald-700 rounded-lg px-4 py-2.5 text-sm text-gray-600 outline-none transition-colors duration-200"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                >
                                    <option>Food</option>
                                    <option>Transport</option>
                                    <option>Housing</option>
                                    <option>Entertainment</option>
                                    <option>Income</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs font-medium text-gray-600">Type</label>
                                <select className="border border-gray-200 focus:border-emerald-700 rounded-lg px-4 py-2.5 text-sm text-gray-600 outline-none transition-colors duration-200"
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
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    className="border border-gray-200 focus:border-emerald-700 rounded-lg px-4 py-2.5 text-sm outline-none transition-colors duration-200"
                                />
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
        
            </div>
            <div>

            <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-5 px-8 md:px-16 pb-8">
                <div className="bg-white border border-gray-100 shadow-[0_2px_20px_rgba(0,0,0,0.04)] flex flex-col gap-4 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                        <h1 className="text-sm font-medium text-gray-500">Total Transactions</h1>
                        <div className="bg-gray-100 text-gray-600 p-2 rounded-full">
                            <Receipt size={18} />
                        </div>
                    </div>
                    <h2 className="text-3xl font-semibold text-gray-900">{transactions.length}</h2>
                </div>

                <div className="bg-white border border-gray-100 shadow-[0_2px_20px_rgba(0,0,0,0.04)] flex flex-col gap-4 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                        <h1 className="text-sm font-medium text-emerald-700">Total Income</h1>
                        <div className="bg-emerald-50 text-emerald-600 p-2 rounded-full">
                            <TrendingUp size={18} />
                        </div>
                    </div>
                    <h2 className="text-3xl font-semibold text-gray-900">{totalIncome.toFixed(2)}</h2>
                </div>

                <div className="bg-white border border-gray-100 shadow-[0_2px_20px_rgba(0,0,0,0.04)] flex flex-col gap-4 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                        <h1 className="text-sm font-medium text-red-500">Total Expenses</h1>
                        <div className="bg-red-50 text-red-500 p-2 rounded-full">
                            <TrendingDown size={18} />
                        </div>
                    </div>
                    <h2 className="text-3xl font-semibold text-gray-900">{totalExpenses.toFixed(2)}</h2>
                </div>

                <div className="bg-white border border-gray-100 shadow-[0_2px_20px_rgba(0,0,0,0.04)] flex flex-col gap-4 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                        <h1 className="text-sm font-medium text-emerald-700">Net Saving</h1>
                        <div className="bg-emerald-50 text-emerald-600 p-2 rounded-full">
                            <HandCoins size={18} />
                        </div>
                    </div>
                    <h2 className="text-3xl font-semibold text-gray-900">{netSaving.toFixed(2)}</h2>
                </div>
            </div>

        {/* final component      */}
      <div className="p-6 md:p-10 bg-white rounded-2xl mx-14 border border-gray-100 shadow-[0_2px_20px_rgba(0,0,0,0.04)]">

    {/* Search + filters */}
    <div className="flex flex-col sm:flex-row gap-3 pb-6">
        <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
                type="search"
                placeholder="Search transactions..."
                className="w-full border border-gray-200 focus:border-emerald-600 rounded-lg pl-9 pr-4 py-2.5 text-sm outline-none transition-colors duration-200"
            />
        </div>

        <select className="border border-gray-200 focus:border-emerald-600 rounded-lg px-4 py-2.5 text-sm text-gray-600 outline-none transition-colors duration-200">
            <option>All Categories</option>
            <option>Food</option>
            <option>Transport</option>
            <option>Entertainment</option>
        </select>

        <select className="border border-gray-200 focus:border-emerald-600 rounded-lg px-4 py-2.5 text-sm text-gray-600 outline-none transition-colors duration-200">
            <option>All Types</option>
            <option>Income</option>
            <option>Expense</option>
        </select>
    </div>

    {/* Table header */}
    <div className="grid grid-cols-[4fr_1fr_1fr_1fr] gap-4 text-xs font-medium text-gray-400 uppercase tracking-wide pb-3 border-b border-gray-100">
        <h1>Description</h1>
        <h1>Category</h1>
        <h1 className="hidden sm:block">Date</h1>
        <h1 className="text-right">Amount</h1>
    </div>

    {/* Rows */}
    <div className="flex flex-col">
        {transactions.map((tx) => (
            <div key={tx.id} className="grid grid-cols-[4fr_1fr_1fr_1fr_0.2fr] gap-4 items-center py-3.5 border-b border-gray-50 last:border-0">
                <span className="text-sm text-gray-900 font-medium truncate">{tx.name}</span>
                <span className="text-xs text-gray-500 bg-gray-50 px-2.5 py-1 rounded-full w-fit">{tx.category}</span>
                <span className="hidden sm:block text-sm text-gray-400">{tx.date}</span>
                <span className={`text-sm font-semibold text-right ${tx.type === "Income" ? "text-emerald-600" : "text-red-600"}`}>
                    {tx.type === "Income" ? "+" : "-"}{tx.amount.toFixed(2)}
                </span>
                <Trash2 
                size={16}
                className="text-gray-400 hover:text-red-500 hover:scale-110 active:scale-90 cursor-pointer transition-all duration-200"
                onClick={() => handleDelete(tx.id)}/>  
            </div>
        ))}
    </div>
</div>

     </div>
        </div>
    )
}

export default Transactions;