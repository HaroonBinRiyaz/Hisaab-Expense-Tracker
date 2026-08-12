import React from "react";
import { Link } from "react-router-dom";
function Hero(){
    return(
        <main className="bg-gradient-to-b from-blue-300 to-green-100 min-h-[calc(100vh-4rem-14rem)] flex flex-col justify-center items-center gap-4 px-6 text-center">
                <p className="text-xs uppercase tracking-widest text-emerald-800 font-semibold bg-emerald-200/70 px-3 py-1 rounded-full">
                    Personal finance, simplified
                </p>
                <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-gray-900 max-w-4xl leading-[1.1]">
                   <span className="text-emerald-700">Hisaab</span> — a tradition, now digital
                </h1>
                <h2 className="text-base md:text-lg text-gray-600 font-normal max-w-md">
                    Take control of your finances.<br/>
                    Track. Understand. Save.
                </h2>
                <Link
                to="/signup"
                className="bg-emerald-600 hover:bg-emerald-700 hover:scale-105 active:scale-95 text-white px-6 py-3 rounded-full text-sm font-medium  transition-all duration-200 mt-2 shadow-sm shadow-emerald-200">
                Get Started
                </Link>
            </main>
    )
}
export default Hero;