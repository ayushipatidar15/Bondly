import React from "react";

const Message = ({ ownMessage, message }) => {
  return (
    <div className={`flex w-full mb-3 ${ownMessage ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[75%] px-4 py-2.5 shadow-sm transition-all animate-in fade-in slide-in-from-bottom-1 duration-300 ${
          ownMessage
            ? "bg-gradient-to-br from-violet-600 to-indigo-600 text-white rounded-[20px] rounded-tr-none shadow-violet-200"
            : "bg-white/80 backdrop-blur-sm text-[#1E1B4B] rounded-[20px] rounded-tl-none border border-white"
        }`}
      >
        <p className="text-sm font-medium leading-relaxed break-words">
          {message}
        </p>
        
        {/* Optional: Add a micro-timestamp container here if needed */}
        <div className={`flex items-center mt-1 opacity-50 text-[10px] ${ownMessage ? "justify-end" : "justify-start"}`}>
           {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
};

export default Message;