import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserData } from "../context/UserContext";
import { PostData } from "../context/PostContext";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [gender, setGender] = useState("");
  const [file, setFile] = useState("");
  const [filePrev, setFilePrev] = useState("");

  const { registerUser, loading } = UserData();
  const { fetchPosts } = PostData();
  const navigate = useNavigate();

  const changeFileHandler = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = () => {
      setFilePrev(reader.result);
      setFile(file);
    };
  };

  const submitHandler = (e) => {
    e.preventDefault();
    const formdata = new FormData();
    formdata.append("name", name);
    formdata.append("email", email);
    formdata.append("password", password);
    formdata.append("gender", gender);
    formdata.append("file", file);

    registerUser(formdata, navigate, fetchPosts);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fdfbff] via-[#f3e8ff] to-[#e9d5ff] flex items-center justify-center p-4 py-10">
      {loading ? (
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-violet-600 border-t-transparent rounded-full animate-spin"></div>
          <h1 className="text-violet-800 font-bold text-xl">Creating your account...</h1>
        </div>
      ) : (
        <div className="flex flex-col md:flex-row bg-white/80 backdrop-blur-xl shadow-2xl rounded-[2.5rem] max-w-5xl w-full overflow-hidden border border-white">
          
          {/* Left Side: Registration Form */}
          <div className="w-full md:w-2/3 p-8 md:p-12">
            <div className="mb-8 text-center md:text-left">
              <h1 className="text-4xl font-black text-[#1E1B4B] mb-2 tracking-tight">Create Account</h1>
              <p className="text-slate-500 font-medium">Join Bondly and start connecting.</p>
            </div>

            <form onSubmit={submitHandler} className="space-y-5">
              {/* Profile Picture Section */}
              <div className="flex flex-col items-center md:items-start gap-4 mb-6">
                <div className="relative group">
                  <div className="w-24 h-24 rounded-full bg-violet-100 border-2 border-dashed border-violet-300 flex items-center justify-center overflow-hidden">
                    {filePrev ? (
                      <img src={filePrev} className="w-full h-full object-cover" alt="Preview" />
                    ) : (
                      <span className="text-violet-400 text-xs font-bold text-center p-2">No Photo</span>
                    )}
                  </div>
                  <label className="absolute bottom-0 right-0 bg-violet-600 text-white p-2 rounded-full cursor-pointer shadow-lg hover:bg-violet-700 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="12 4v16m8-8H4" />
                    </svg>
                    <input type="file" className="hidden" onChange={changeFileHandler} accept="image/*" required />
                  </label>
                </div>
                <p className="text-[10px] uppercase tracking-widest font-black text-slate-400">Upload Profile Image</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                  <input
                    type="text"
                    className="w-full bg-white border-none ring-1 ring-purple-100 focus:ring-2 focus:ring-violet-400 p-3 rounded-xl outline-none transition shadow-inner"
                    placeholder="Enter Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Email</label>
                  <input
                    type="email"
                    className="w-full bg-white border-none ring-1 ring-purple-100 focus:ring-2 focus:ring-violet-400 p-3 rounded-xl outline-none transition shadow-inner"
                    placeholder="Enter Gmail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Password</label>
                  <input
                    type="password"
                    className="w-full bg-white border-none ring-1 ring-purple-100 focus:ring-2 focus:ring-violet-400 p-3 rounded-xl outline-none transition shadow-inner"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Gender</label>
                  <select
                    className="w-full bg-white border-none ring-1 ring-purple-100 focus:ring-2 focus:ring-violet-400 p-3 rounded-xl outline-none transition shadow-inner"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    required
                  >
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>

              <button className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-violet-200 transition-all transform hover:-translate-y-1 mt-4">
                Complete Registration
              </button>
            </form>
          </div>

          {/* Right Side: Redirect */}
          <div className="w-full md:w-1/3 bg-gradient-to-br from-violet-600 to-fuchsia-500 p-12 flex items-center justify-center text-center text-white relative">
             <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
             
             <div className="relative z-10 space-y-6">
                <h2 className="text-3xl font-black">Welcome Back?</h2>
                <p className="text-violet-100 font-medium">Already part of the family? Jump back in!</p>
                <Link
                  to="/login"
                  className="inline-block bg-white text-violet-600 font-bold px-8 py-3 rounded-2xl shadow-xl hover:bg-violet-50 transition-colors"
                >
                  Login
                </Link>
             </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default Register;
