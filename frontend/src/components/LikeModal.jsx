import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom"; // Added missing import
import { LoadingAnimation } from "./Loading";
import { IoClose } from "react-icons/io5"; // Modern close icon

const LikeModal = ({ isOpen, onClose, id }) => {
  const [value, setValue] = useState([]);
  const [loading, setLoading] = useState(true); // Fixed: Added useState

  useEffect(() => {
    async function fetchLikes() {
      if (!isOpen) return;
      setLoading(true);
      try {
        const { data } = await axios.get("/api/post/" + id);
        setValue(data);
        setLoading(false);
      } catch (error) {
        console.log(error);
        setLoading(false);
      }
    }
    fetchLikes();
  }, [id, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[#1e1b4b]/40 backdrop-blur-sm flex items-center justify-center z-[200] p-4 animate-in fade-in duration-200">
      <div className="bg-white/90 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-white w-full max-w-sm overflow-hidden flex flex-col max-h-[70vh]">
        
        {/* Modal Header */}
        <div className="flex justify-between items-center p-5 border-b border-purple-50">
          <h2 className="font-black text-[#1E1B4B] tracking-tight text-lg ml-2">Liked by</h2>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-rose-50 hover:text-rose-500 text-slate-400 rounded-full transition-all"
          >
            <IoClose size={24} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 overflow-y-auto custom-scrollbar">
          {loading ? (
            <div className="flex justify-center py-10">
              <LoadingAnimation />
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {value && value.length > 0 ? (
                value.map((e, i) => (
                  <Link
                    key={i}
                    className="group flex items-center gap-4 p-3 rounded-2xl hover:bg-violet-50 transition-all border border-transparent hover:border-violet-100"
                    to={`/user/${e._id}`}
                    onClick={onClose}
                  >
                    <div className="text-[10px] font-black text-slate-300 group-hover:text-violet-300 w-4">
                      {i + 1}
                    </div>
                    <img
                      className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
                      src={e.profilePic.url}
                      alt={e.name}
                    />
                    <span className="font-bold text-[#1E1B4B] group-hover:text-violet-700 transition-colors">
                      {e.name}
                    </span>
                    <div className="ml-auto text-violet-300 opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="text-center py-10">
                  <p className="text-slate-400 font-medium italic">No likes yet. Be the first!</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LikeModal;