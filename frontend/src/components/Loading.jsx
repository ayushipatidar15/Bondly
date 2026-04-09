import React from "react";

// Full Screen Loader for Page Transitions
export const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] w-full gap-4">
      <div className="relative flex items-center justify-center">
        {/* Outer Glowing Ring */}
        <div className="absolute animate-ping h-20 w-20 rounded-full bg-violet-400 opacity-20"></div>
        
        {/* Main Spinner */}
        <div className="h-16 w-16 rounded-full border-4 border-violet-100 border-t-violet-600 animate-spin shadow-lg"></div>
      </div>
      
      <p className="text-violet-600 font-black text-xs uppercase tracking-[0.2em] animate-pulse">
        Connecting...
      </p>
    </div>
  );
};

// Inline Spinner for Buttons and Small Elements
export const LoadingAnimation = () => {
  return (
    <div className="relative inline-flex items-center justify-center">
      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
    </div>
  );
};
