import React, {useState} from "react";
import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import {
    signInWithPopup,
    signInWithRedirect,
    getRedirectResult,
} from "firebase/auth";
import { auth, googleProvider } from "../firebase";
import { API } from "../api";



function Signup() {
    const navigate = useNavigate();
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [error, setError] = useState("")

const finishLogin = async (result) => {
    const idToken = await result.user.getIdToken();

    const res = await fetch(`${API}/auth/firebase`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
    });
    const data = await res.json();

    if (!res.ok) {
        setError(data.message);
        return;
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    navigate("/dashboard");
};

// 2. The button handler: popup first, redirect as a fallback
const handleGoogle = async () => {
    setError("");
    try {
        const result = await signInWithPopup(auth, googleProvider);
        await finishLogin(result);
    } catch (err) {
        if (
            err.code === "auth/popup-blocked" ||
            err.code === "auth/operation-not-supported-in-this-environment"
        ) {
            await signInWithRedirect(auth, googleProvider);
            return;
        }
        if (
            err.code === "auth/popup-closed-by-user" ||
            err.code === "auth/cancelled-popup-request"
        ) {
            return;
        }
        console.error(err);
        setError("Google sign-in failed");
    }
};

// 3. Completes the login when the user comes back from a redirect
useEffect(() => {
    getRedirectResult(auth)
        .then((result) => {
            if (result) finishLogin(result);
        })
        .catch((err) => {
            console.error(err);
            setError("Google sign-in failed");
        });
}, []);

const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
        const res = await fetch(`${API}/auth/signup`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password }),
        });
        const data = await res.json();
        if (!res.ok) {
            setError(data.message);
            return;
        }
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        navigate("/dashboard");
    } catch (err) {
        setError("Could not reach the server");
    }
};
    return (
        <div className="w-screen h-screen flex flex-col md:flex-row overflow-hidden">
            
            {/* Left side - Form */}
            <div className="w-full md:w-1/2 h-full bg-white flex flex-col overflow-y-auto">
                <nav className="w-full h-16 flex justify-start items-center px-8 md:px-12 border-b border-gray-100 shrink-0">
                    <Link
                    to="/"
                    className="text-gray-900 font-semibold text-xl tracking-tight hover:scale-105 hover:text-emerald-700 transition-all duration-200"
                    >
                    Hisaab{" "}
                    <span className="text-emerald-700 font-normal text-sm">حساب</span>
                    </Link>
                </nav>

                <div className="flex-1 flex flex-col justify-center items-center px-8 py-6">
                    <div className="w-full max-w-sm">
                        <div className="mb-6">
                            <h1 className="text-3xl text-gray-900">Create <span className="text-emerald-700 font-semibold">Account</span></h1>
                            <h2 className="text-base text-gray-500 mt-1">Start managing your money</h2>
                        </div>

                        <form action="" onSubmit={handleSubmit} className="flex flex-col gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="name" className="text-xs font-medium text-gray-600">Name</label>
                                <input 
                                id="name"
                                value={name}
                                required
                                type="text" 
                                placeholder="Your name"
                                className="border border-gray-300 focus:border-emerald-600 rounded-lg px-4 py-2.5 text-sm outline-none transition-colors duration-200"
                                onChange ={(e)=>{
                                setName(e.target.value)
                                setError("")
                            }
                        }                                
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="email" className="text-xs font-medium text-gray-600">Email</label>
                                <input 
                                id="email"
                                type="email" 
                                required
                                value={email}
                                placeholder="you@example.com"
                                className="border border-gray-300 focus:border-emerald-600 rounded-lg px-4 py-2.5 text-sm outline-none transition-colors duration-200"
                                onChange ={(e)=>{
                                setEmail(e.target.value)
                                setError("")
                            }
                        }
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="password" className="text-xs font-medium text-gray-600">Password</label>
                                <input 
                                id="password"
                                type="password"
                                required
                                value={password} 
                                placeholder="••••••••"
                                minLength={6}
                                className="border border-gray-300 focus:border-emerald-600 rounded-lg px-4 py-2.5 text-sm outline-none transition-colors duration-200"
                                onChange ={(e)=>{
                                setPassword(e.target.value)
                                setError("")
                            }
                        }
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="confirmPassword" className="text-xs font-medium text-gray-600">Confirm Password</label>
                                <input 
                                id="confirmPassword"
                                type="password"
                                value={confirmPassword} 
                                placeholder="••••••••"
                                required
                                minLength={6}
                                className="border border-gray-300 focus:border-emerald-600 rounded-lg px-4 py-2.5 text-sm outline-none transition-colors duration-200"
                                onChange ={(e)=>{
                                setConfirmPassword(e.target.value)
                                setError("")
                            }
                        }
                                />
                            </div>
                            {error && <p className="text-sm text-red-500">{error}</p>}
                            <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 hover:scale-[1.02] active:scale-95 text-white py-2.5 rounded-lg text-sm font-medium transition-all duration-200 mt-2 shadow-sm shadow-emerald-200">
                                Sign up
                            </button>

                            {error && ( <p className="text-sm text-center text-red-500">{error}</p>)}

                            <div className="flex items-center gap-3 my-1">
                                <div className="h-px bg-gray-200 flex-1" />
                                <span className="text-xs text-gray-400">or</span>
                                <div className="h-px bg-gray-200 flex-1" />
                            </div>

                            <button type="button"onClick={handleGoogle} className="w-full bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200">
                                Sign up with Google
                            </button>

                            {/* Already have account - shows only on mobile since right panel is hidden */}
                            <div className="flex items-center justify-center gap-2 pt-2 md:hidden">
                                <span className="text-sm text-gray-500">Already have an account?</span>
                                <Link to="/login" className="text-sm font-medium text-emerald-700 hover:text-emerald-800">
                                    Login
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            {/* Right side - Login CTA (hidden on mobile) */}
            <div className="hidden md:flex w-1/2 h-full bg-linear-to-b from-emerald-600 to-emerald-700 flex-col justify-center items-center text-center px-12 relative overflow-hidden">
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/40 rounded-full blur-3xl" />
                <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-700/40 rounded-full blur-3xl" />
                
                <div className="relative z-10 flex flex-col items-center gap-4">
                    <p className="text-xs uppercase tracking-widest text-emerald-100 font-semibold">Welcome back</p>
                    <h1 className="text-4xl font-semibold tracking-tight text-white leading-tight max-w-sm">
                        Already keeping your <span>Hisaab</span>?
                    </h1>
                    <h2 className="text-base text-emerald-50 max-w-xs">
                        Sign in to pick up right where you left off.
                    </h2>
                    <Link 
                        to="/login" 
                        className="mt-4 bg-white   hover:scale-110 active:scale-95 text-emerald-700 px-8 py-3 rounded-lg text-sm font-semibold transition-all duration-200 shadow-lg"
                    >
                        Login
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Signup;
