import React from "react";
import { Link } from "react-router-dom";
function Footer(){
    return(
        <footer className="bg-gray-50 w-full min-h-56 px-8 md:px-16 py-10 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-center border-t border-gray-100">
                <div className="flex flex-col justify-center gap-2 order-2 md:order-1">
                    <h3 className="text-gray-900 font-semibold text-base">Hisaab <span className="text-gray-400 font-normal text-sm">حساب</span></h3>
                    <a href="" target="_blank" cursor-pointer className="text-emerald-700 font-semi-bold text-sm">Get in touch with the Developer</a>
                    <div className="flex flex-col gap-1.5 text-sm text-gray-500">
                        <a href="mailto:mirharoonriyaz@gmail.com" target="_blank" className="hover:text-emerald-700 transition-colors duration-200 w-fit">
                            Email: mirharoonriyaz@gmail.com
                        </a>
                        <a href="https://github.com/HaroonBinRiyaz" target="_blank" className="hover:text-emerald-700 transition-colors duration-200 w-fit">
                            github.com/HaroonBinRiyaz
                        </a>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">© 2026 Hisaab. All rights reserved.</p>
                </div>

                <div className="flex flex-col justify-center gap-2 order-1 md:order-2 border-l-0 md:border-l border-gray-200 md:pl-10">
                    <p className="text-xs uppercase tracking-wider text-emerald-700 font-semibold">Ready when you are</p>
                    <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 leading-tight">
                        Let's get your finances in order
                    </h1>
                    <Link to="/signup" className="text-sm font-medium text-emerald-700 flex items-center gap-1 w-fit mt-1 hover:scale-105 hover:mx-1 transition-all duration-200">
                        Get started →
                    </Link>
                </div>
            </footer> 
    )
}

export default Footer;