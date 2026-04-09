import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserData } from "../context/UserContext";
import { PostData } from "../context/PostContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const { loginUser, loading } = UserData();
  const { fetchPosts } = PostData();

  const submitHandler = async (e) => {
    e.preventDefault();
    
    // 1. Clean the data (Trimming spaces and lowercasing email)
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    // 2. Call the login function from context
    // We pass the cleaned data to ensure it matches the DB exactly
    try {
      await loginUser(cleanEmail, cleanPassword, navigate, fetchPosts);
    } catch (err) {
      console.error("Login failed:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fdfbff] via-[#f3e8ff] to-[#e9d5ff] flex items-center justify-center p-4">
      {loading ? (
        <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-violet-600 border-t-transparent rounded-full animate-spin"></div>
            <h1 className="text-violet-800 font-bold">Authenticating...</h1>
        </div>
      ) : (
        <div className="flex flex-col md:flex-row bg-white/80 backdrop-blur-xl shadow-2xl rounded-[2.5rem] max-w-4xl w-full overflow-hidden border border-white">
          
          {/* Left Side: Form */}
          <div className="w-full md:w-3/5 p-8 md:p-12 flex flex-col justify-center">
            <div className="mb-10 text-center md:text-left">
              <h1 className="text-4xl font-black text-[#1E1B4B] mb-2 tracking-tight">
                Welcome Back
              </h1>
              <p className="text-slate-500 font-medium">Please enter your details to login.</p>
            </div>

            <form onSubmit={submitHandler} className="space-y-6">
              <div className="space-y-4">
                <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Email Address</label>
                    <input
                    type="email"
                    className="w-full bg-white/50 border-none ring-1 ring-purple-100 focus:ring-2 focus:ring-violet-400 p-4 rounded-2xl outline-none transition shadow-inner"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Password</label>
                    <input
                    type="password"
                    className="w-full bg-white/50 border-none ring-1 ring-purple-100 focus:ring-2 focus:ring-violet-400 p-4 rounded-2xl outline-none transition shadow-inner"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    />
                </div>
              </div>

              <div className="pt-4">
                <button 
                  type="submit"
                  className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-violet-200 transition-all transform hover:-translate-y-1 active:scale-95"
                >
                  Sign In
                </button>
              </div>
            </form>
          </div>

          {/* Right Side: Branding/Redirect */}
          <div className="w-full md:w-2/5 bg-gradient-to-br from-violet-600 to-fuchsia-500 p-12 flex items-center justify-center text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/10 rounded-full -ml-12 -mb-12"></div>
            
            <div className="relative z-10 space-y-6">
              <h2 className="text-3xl font-black">New Here?</h2>
              <p className="text-violet-100 font-medium">Join the Bondly community and start connecting with friends today.</p>
              <Link
                to="/register"
                className="inline-block bg-white text-violet-600 font-bold px-8 py-3 rounded-2xl shadow-xl hover:bg-violet-50 transition-colors"
              >
                Create Account
              </Link>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default Login;