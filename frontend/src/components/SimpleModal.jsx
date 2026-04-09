import React from "react";
import { IoClose } from "react-icons/io5";

const SimpleModal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[300] flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={onClose} // Close when clicking backdrop
    >
      {/* Blurred Backdrop */}
      <div className="absolute inset-0 bg-[#1e1b4b]/30 backdrop-blur-sm"></div>

      {/* Modal Container */}
      <div 
        className="relative bg-white/90 backdrop-blur-2xl rounded-[2.5rem] p-6 shadow-2xl border border-white w-full max-w-[320px] animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
      >
        {/* Close Button Header */}
        <div className="flex justify-end absolute top-4 right-4">
          <button 
            onClick={onClose} 
            className="p-1.5 hover:bg-rose-50 hover:text-rose-500 text-slate-400 rounded-full transition-all active:scale-90"
          >
            <IoClose size={20} />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex flex-col gap-3 mt-4">
          {children}
        </div>
      </div>
    </div>
  );
};

export default SimpleModal;