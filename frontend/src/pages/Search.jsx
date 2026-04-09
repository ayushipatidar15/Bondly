import axios from "axios";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { LoadingAnimation } from "../components/Loading";
import { FaSearch } from "react-icons/fa"; // Added for a better icon

const Search = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  async function fetchUsers() {
    setLoading(true);
    try {
      const { data } = await axios.get("/api/user/all?search=" + search);
      setUsers(data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fdfbff] via-[#f3e8ff] to-[#e9d5ff] pt-10 pb-20 px-4">
      <div className="max-w-2xl mx-auto flex flex-col items-center">
        
        {/* Modern Search Bar */}
        <div className="w-full bg-white/70 backdrop-blur-md p-2 rounded-[2rem] shadow-xl shadow-purple-200/50 border border-white flex items-center gap-2 mb-10">
          <div className="pl-4 text-violet-400">
            <FaSearch />
          </div>
          <input
            type="text"
            className="flex-1 bg-transparent border-none outline-none p-3 text-[#1E1B4B] font-medium placeholder:text-slate-400"
            placeholder="Find your friends..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchUsers()} // Search on Enter key
          />
          <button
            onClick={fetchUsers}
            className="bg-violet-600 hover:bg-violet-700 text-white px-8 py-3 rounded-full font-bold transition-all shadow-md active:scale-95"
          >
            Search
          </button>
        </div>

        {/* Results Section */}
        <div className="w-full flex flex-col gap-3">
          {loading ? (
            <div className="flex justify-center py-10">
              <LoadingAnimation />
            </div>
          ) : (
            <>
              {users && users.length > 0 ? (
                users.map((e) => (
                  <Link
                    key={e._id}
                    className="group bg-white/60 hover:bg-white border border-white p-4 rounded-2xl flex items-center gap-4 transition-all shadow-sm hover:shadow-md hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-2"
                    to={`/user/${e._id}`}
                  >
                    <div className="relative">
                      <img
                        src={e.profilePic.url}
                        alt={e.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-violet-100 group-hover:border-violet-400 transition-colors"
                      />
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></div>
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-bold text-[#1E1B4B] group-hover:text-violet-700 transition-colors">
                        {e.name}
                      </h3>
                      <p className="text-xs text-slate-500 font-medium tracking-wide">View Profile</p>
                    </div>

                    <div className="text-violet-300 group-hover:text-violet-600 transition-colors pr-2">
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="9 5l7 7-7 7" />
                       </svg>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="text-center py-20 bg-white/30 backdrop-blur-sm rounded-3xl border border-dashed border-purple-300">
                  <p className="text-slate-400 font-medium">
                    {search ? "No users found with that name" : "Start typing to find someone amazing"}
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Search;
