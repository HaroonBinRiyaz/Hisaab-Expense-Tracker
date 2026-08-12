import React from "react";
import { Link } from "react-router-dom";
function Navbar(){
    return(
        <nav className="bg-white w-full h-16 flex justify-between items-center px-8 md:px-16 border-b border-gray-100 sticky top-0 z-50">
                <Link to="/" className="text-gray-900 font-semibold text-lg tracking-tight">
                    Hisaab <span className="text-gray-400 font-normal text-sm">حساب</span>
                </Link>
                <div className="flex items-center gap-8">
                    <Link 
                        to="/login" 
                        className="text-sm text-gray-600 hover:text-emerald-800 hover:underline underline-offset-4 transition-all duration-200"
                    >
                        Login
                    </Link>
                    <Link 
                        to="/signup" 
                        className="text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 px-5 py-2 rounded-full transition-colors duration-200"
                    >
                        Sign up
                    </Link>
                </div>
            </nav>
    )
}

export default Navbar;