import React from "react";
import { Link } from "react-router-dom";
import { IoClose } from "react-icons/io5";

const Modal = ({ value, title, setShow }) => {
  return (
    <div className="fixed inset-0 bg-[#1e1b4b]/40 backdrop-blur-sm flex items-center justify-center z-[150] p-4 animate-in fade-in duration-200">
      {/* Modal Container */}
      <div className="bg-white/90 backdrop-blur-xl rounded-[2.5rem] shadow-2xl border border-white w-full max-w-sm overflow-hidden flex flex-col max-h-[500px]">
        
        {/* Sticky Header */}
        <div className="flex justify-between items-center p-6 border-b border-purple-50">
          <h2 className="text-xl font-black text-[#1E1B4B] tracking-tight">
            {title}
          </h2>
          <button 
            onClick={() => setShow(false)} 
            className="p-2 hover:bg-rose-50 hover:text-rose-500 text-slate-400 rounded-full transition-all"
          >
            <IoClose size={24} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
          {value && value.length > 0 ? (
            value.map((e, i) => (
              <Link
                key={e._id || i}
                className="flex items-center gap-4 p-3 rounded-2xl hover:bg-violet-50 transition-all group border border-transparent hover:border-violet-100"
                to={`/user/${e._id}`}
                onClick={() => setShow(false)}
              >
                <div className="w-8 text-center text-xs font-bold text-slate-300 group-hover:text-violet-400">
                  {i + 1}
                </div>
                
                <div className="relative">
                   <img
                    className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
                    src={e.profilePic?.url}
                    alt={e.name}
                  />
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></div>
                </div>

                <div className="flex flex-col">
                   <span className="font-bold text-[#1E1B4B] group-hover:text-violet-700 transition-colors">
                    {e.name}
                  </span>
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">
                    View Profile
                  </span>
                </div>

                <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-violet-400 pr-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4z" />
                </svg>
              </div>
              <p className="text-slate-400 font-medium italic">No {title} yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;
