import React , { useState }from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useEffect } from "react";
import {
    signInWithPopup,
    signInWithRedirect,
    getRedirectResult,
} from "firebase/auth";
import { auth, googleProvider } from "../firebase";
import { API } from "../api";


function Login(){
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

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
        const res = await fetch(`${API}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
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
        console.error(err);
        setError("Could not reach the server");
    }
};
    return(
        <div className="w-screen h-screen bg-gray-50">
            <nav className="bg-white w-full h-16 flex justify-center items-center px-8 md:px-16 border-b border-gray-100 sticky top-0 z-50">
                <Link to="/" className="text-gray-900 font-semibold text-xl tracking-tight hover:scale-105 hover:text-emerald-700 transition-all duration-200">
                    Hisaab <span className="text-emerald-700 font-normal text-sm">حساب</span>
                </Link>
            </nav>
            <div className="w-full px-6 py-16 flex flex-col justify-center items-center gap-10">
                <div className="flex flex-col items-center gap-1 text-center">
                    <h1 className="text-3xl text-gray-900">
                        Welcome <span className="text-emerald-700 font-semibold">Back</span>
                    </h1>
                    <h2 className="text-lg text-gray-500">
                        <span className="text-emerald-700 font-semibold">Sign in</span> to your account
                    </h2>
                </div>

                <div className="bg-white shadow-[0_2px_20px_rgba(16,185,129,0.08)] border border-gray-100 rounded-2xl w-full max-w-sm p-8">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <input 
                            className="border border-gray-200 focus:border-emerald-600 rounded-lg px-4 py-2.5 text-sm outline-none transition-colors duration-200" 
                            type="email" 
                            placeholder="Email"
                            value={email}
                            onChange ={(e)=>{
                                setEmail(e.target.value)
                                setError("")
                            }
                        }      
                        />
<div className="relative">
    <input
        className="w-full border border-gray-200 focus:border-emerald-600 rounded-lg px-4 py-2.5 pr-11 text-sm outline-none transition-colors duration-200"
        type={showPassword ? "text" : "password"}
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
    />
    <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-emerald-700 transition-colors duration-200"
        aria-label={showPassword ? "Hide password" : "Show password"}
    >
        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
    </button>
</div>
                        {error && ( <p className="text-sm text-center text-red-500">{error}</p>)}
                        <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 hover:scale-[1.02] active:scale-95 text-white py-2.5 rounded-lg text-sm font-medium transition-all duration-200 mt-2 shadow-sm shadow-emerald-200">
                            Login
                        </button>
                        <div className="flex items-center gap-3 my-1">
                            <div className="h-px bg-gray-200 flex-1" />
                            <span className="text-xs text-gray-400">or</span>
                            <div className="h-px bg-gray-200 flex-1" />
                        </div>


                        <button type="button" onClick={handleGoogle} className="w-full bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200">
                            Login with Google
                        </button>
                    </form>
                </div>

                <div className="flex flex-col items-center gap-2">
                    <h2 className="text-sm text-gray-500">Don't have an account?</h2>
                    <Link 
                        to="/signup" 
                        className="bg-emerald-700 hover:bg-emerald-600 active:scale-90 px-6 py-2 rounded-lg text-white text-sm font-medium transition-all duration-200"
                    >
                        Signup
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Login