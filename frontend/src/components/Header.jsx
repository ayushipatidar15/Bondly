import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full h-16 bg-white/70 backdrop-blur-md border-b border-white/50 flex items-center justify-between px-6 md:px-12 z-[100] transition-all">
      {/* Brand Logo Section */}
      <Link to="/" className="flex items-center gap-2 group">
        <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-200 group-hover:rotate-6 transition-transform">
          <i className="fa-brands fa-weixin text-white text-xl"></i>
        </div>
        <span className="font-black text-2xl text-[#1E1B4B] tracking-tighter">
          Bondly<span className="text-violet-600"></span>
        </span>
      </Link>
      
    </header>
  );
};

export default Header;