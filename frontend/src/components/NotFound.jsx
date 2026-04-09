import React from "react";
import { useNavigate } from "react-router-dom";
import { IoHomeOutline, IoArrowBackOutline } from "react-icons/io5";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fdfbff] via-[#f3e8ff] to-[#e9d5ff] flex items-center justify-center p-6">
      <div className="relative max-w-md w-full text-center space-y-8 animate-in fade-in zoom-in duration-500">
        
        {/* Artistic Background Number */}
        <div className="absolute inset-0 flex items-center justify-center -z-10 select-none">
          <span className="text-[12rem] font-black text-violet-200/40 tracking-tighter">
            404
          </span>
        </div>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-violet-100 text-violet-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
            Error Detected
          </div>
          <h1 className="text-5xl font-black text-[#1E1B4B] tracking-tight">
            Lost in Space<span className="text-violet-600">?</span>
          </h1>
          <p className="text-slate-500 font-medium">
            The page you’re looking for has drifted away or never existed in this galaxy.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => navigate("/")}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-violet-200 hover:shadow-violet-300 hover:scale-[1.02] transition-all active:scale-95"
          >
            <IoHomeOutline size={20} />
            Back to Home
          </button>
          
          <button
            onClick={() => navigate(-1)}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-[#1E1B4B] px-8 py-4 rounded-2xl font-bold border border-purple-100 hover:bg-purple-50 transition-all active:scale-95"
          >
            <IoArrowBackOutline size={20} />
            Previous Page
          </button>
        </div>

        <div className="pt-8">
          <span className="text-2xl font-black text-[#1E1B4B] tracking-tighter opacity-20">
            Bondly<span className="text-violet-600">.</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default NotFound;