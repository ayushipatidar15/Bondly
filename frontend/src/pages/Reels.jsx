import React, { useState, useEffect } from "react";
import AddPost from "../components/AddPost";
import { PostData } from "../context/PostContext";
import PostCard from "../components/PostCard";
import { FaArrowUp, FaArrowDownLong } from "react-icons/fa6";
import { Loading } from "../components/Loading";

const Reels = () => {
  const { reels, loading } = PostData();
  const [index, setIndex] = useState(0);

  const prevReel = () => {
    if (index > 0) setIndex(index - 1);
  };

  const nextReel = () => {
    if (index < reels.length - 1) setIndex(index + 1);
  };

  // Enable Keyboard Navigation (Up/Down Arrows)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowUp") prevReel();
      if (e.key === "ArrowDown") nextReel();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [index, reels]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fdfbff] via-[#f3e8ff] to-[#e9d5ff] pt-6 pb-32 px-4">
      {loading ? (
        <Loading />
      ) : (
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-8">
          
          {/* Add Reel Section */}
          <div className="w-full max-w-[500px] bg-white/70 backdrop-blur-md rounded-3xl shadow-xl border border-white p-2">
            <AddPost type="reel" />
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 w-full animate-in fade-in zoom-in duration-500">
            {reels && reels.length > 0 ? (
              <div className="relative shadow-2xl rounded-[2.5rem] overflow-hidden border-8 border-white bg-black w-full max-w-[400px] min-h-[600px] flex items-center">
                 <PostCard
                    key={reels[index]._id}
                    value={reels[index]}
                    type={"reel"}
                  />
              </div>
            ) : (
              <div className="text-center py-20 px-10 bg-white/40 backdrop-blur-sm rounded-3xl border border-dashed border-purple-300 w-full max-w-[400px]">
                <p className="text-violet-700 font-bold text-lg">No Reels Yet</p>
                <p className="text-slate-500 text-sm">Be the first to upload a video!</p>
              </div>
            )}

            {/* Navigation Buttons Sidebar */}
            {reels && reels.length > 0 && (
              <div className="flex flex-row md:flex-col justify-center items-center gap-4 bg-white/30 p-4 rounded-full backdrop-blur-sm border border-white/50">
                <button
                  disabled={index === 0}
                  className={`p-5 rounded-full shadow-lg transition-all transform active:scale-90 ${
                    index === 0 
                    ? "bg-slate-200 text-slate-400 cursor-not-allowed opacity-50" 
                    : "bg-white text-violet-600 hover:bg-violet-600 hover:text-white"
                  }`}
                  onClick={prevReel}
                >
                  <FaArrowUp size={20} />
                </button>

                <div className="hidden md:block h-10 w-1 bg-violet-200 rounded-full"></div>

                <button
                  disabled={index === reels.length - 1}
                  className={`p-5 rounded-full shadow-lg transition-all transform active:scale-90 ${
                    index === reels.length - 1 
                    ? "bg-slate-200 text-slate-400 cursor-not-allowed opacity-50" 
                    : "bg-white text-violet-600 hover:bg-violet-600 hover:text-white"
                  }`}
                  onClick={nextReel}
                >
                  <FaArrowDownLong size={20} />
                </button>
                
                <div className="flex flex-col items-center">
                   <span className="text-[10px] font-black text-violet-500 uppercase tracking-widest">
                    {index + 1}
                  </span>
                  <div className="w-4 h-[1px] bg-violet-300 my-0.5"></div>
                  <span className="text-[10px] font-black text-violet-300 uppercase tracking-widest">
                    {reels.length}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Reels;