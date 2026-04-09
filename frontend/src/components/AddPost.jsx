import React, { useState } from "react";
import { PostData } from "../context/PostContext";
import { LoadingAnimation } from "./Loading";
import { FaImage, FaVideo, FaPlus } from "react-icons/fa6"; // Modern icons

const AddPost = ({ type }) => {
  const [caption, setCaption] = useState("");
  const [file, setFile] = useState(null);
  const [filePrev, setFilePrev] = useState("");

  const { addPost, addLoading } = PostData();

 const changeFileHandler = (e) => {
  const selectedFile = e.target.files[0];
  if (!selectedFile) return;

  const reader = new FileReader();
  reader.readAsDataURL(selectedFile);

  reader.onloadend = () => {
    setFilePrev(reader.result);
    setFile(selectedFile);
  };
};

 const submitHandler = (e) => {
  e.preventDefault();

  if (!file) {
    alert(`Please upload a ${type}`);
    return;
  }

  const formdata = new FormData();
  formdata.append("caption", caption);
  formdata.append("file", file);
  formdata.append("type", type);  
  addPost(formdata, setFile, setCaption, setFilePrev, type);
};

  return (
    <div className="w-full flex items-center justify-center py-6 px-4">
      <div className="bg-white/70 backdrop-blur-xl p-6 md:p-8 rounded-[2.5rem] shadow-2xl shadow-purple-200/50 border border-white max-w-lg w-full transition-all hover:shadow-purple-300/40">
        
        <div className="flex flex-col items-center mb-6">
           <h2 className="text-2xl font-black text-[#1E1B4B] tracking-tight">
             Share a {type === "post" ? "Moment" : "Reel"}
           </h2>
           <div className="h-1 w-10 bg-violet-500 rounded-full mt-1"></div>
        </div>

        <form onSubmit={submitHandler} className="flex flex-col gap-5">
          {/* Caption Input */}
          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Caption</label>
            <input
              type="text"
              className="w-full bg-white/50 border-none ring-1 ring-purple-100 focus:ring-2 focus:ring-violet-400 p-4 rounded-2xl outline-none transition shadow-inner text-[#1E1B4B]"
              placeholder="What's on your mind?..."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
            />
          </div>

          {/* Custom File Upload Area */}
          <div className="relative group">
           <input
  type="file"
  id="file-upload"
  name="file"
  className="hidden"
  accept={type === "post" ? "image/*" : "video/*"}
  onChange={changeFileHandler}
/>
            <label 
              htmlFor="file-upload"
              className="flex flex-col items-center justify-center w-full min-h-[160px] bg-violet-50/50 border-2 border-dashed border-violet-200 rounded-3xl cursor-pointer hover:bg-violet-50 hover:border-violet-400 transition-all group"
            >
              {filePrev ? (
                <div className="w-full p-2 animate-in zoom-in duration-300">
                  {type === "post" ? (
                    <img src={filePrev} alt="Preview" className="w-full max-h-[300px] object-cover rounded-2xl shadow-lg" />
                  ) : (
                    <video
                      controlsList="nodownload"
                      controls
                      src={filePrev}
                      className="w-full max-h-[450px] rounded-2xl shadow-lg"
                    />
                  )}
                  <p className="text-[10px] text-center text-violet-500 font-bold uppercase mt-3 tracking-wider">Click to change file</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3 py-6">
                  <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-violet-500 group-hover:scale-110 transition-transform">
                    {type === "post" ? <FaImage size={24} /> : <FaVideo size={24} />}
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-bold text-slate-600">Click to upload {type}</p>
                    <p className="text-xs text-slate-400 mt-1 font-medium">PNG, JPG or MP4</p>
                  </div>
                </div>
              )}
            </label>
          </div>

          {/* Submit Button */}
          <button
            disabled={addLoading}
            className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest text-sm transition-all transform active:scale-95 shadow-xl flex items-center justify-center gap-2 ${
              addLoading 
                ? "bg-slate-100 text-slate-400 cursor-not-allowed" 
                : "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-violet-200 hover:shadow-violet-300"
            }`}
          >
            {addLoading ? (
              <LoadingAnimation />
            ) : (
              <>
                <FaPlus size={14} />
                Share {type}
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddPost;
