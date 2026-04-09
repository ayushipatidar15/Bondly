import React, { useEffect, useState } from "react";
import { BsChatFill, BsThreeDotsVertical } from "react-icons/bs";
import { IoHeartOutline, IoHeartSharp, IoSend } from "react-icons/io5";
import { UserData } from "../context/UserContext";
import { PostData } from "../context/PostContext";
import { format } from "date-fns";
import { Link } from "react-router-dom";
import { MdDelete, MdEdit } from "react-icons/md";
import SimpleModal from "./SimpleModal";
import { LoadingAnimation } from "./Loading";
import toast from "react-hot-toast";
import axios from "axios";
import LikeModal from "./LikeModal";
import { SocketData } from "../context/SocketContext";

const PostCard = ({ type, value }) => {
  const [isLike, setIsLike] = useState(false);
  const [show, setShow] = useState(false);
  const { user } = UserData();
  const { likePost, addComment, deletePost, loading, fetchPosts } = PostData();
  const { onlineUsers } = SocketData();

  // Defensive date formatting
  const formatDate = value?.createdAt 
    ? format(new Date(value.createdAt), "MMM do") 
    : "Recently";

  useEffect(() => {
    if (value?.likes && user?._id) {
      setIsLike(value.likes.includes(user._id));
    }
  }, [value, user?._id]);

  const likeHandler = () => {
    setIsLike(!isLike);
    likePost(value?._id);
  };

  const [comment, setComment] = useState("");
  const addCommentHandler = (e) => {
    e.preventDefault();
    addComment(value?._id, comment, setComment, setShow);
  };

  const [showModal, setShowModal] = useState(false);
  const [showInput, setShowInput] = useState(false);
  const [caption, setCaption] = useState(value?.caption || "");
  const [captionLoading, setCaptionLoading] = useState(false);

  const updateCaption = async () => {
    setCaptionLoading(true);
    try {
      const { data } = await axios.put("/api/post/" + value?._id, { caption });
      toast.success(data.message);
      fetchPosts();
      setShowInput(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    } finally {
      setCaptionLoading(false);
    }
  };

  const [open, setOpen] = useState(false);

  return (
    <div className="w-full flex items-center justify-center py-6 px-4">
      <SimpleModal isOpen={showModal} onClose={() => setShowModal(false)}>
        <div className="flex flex-col gap-2 p-2">
          <button onClick={() => { setShowModal(false); setShowInput(true); }} 
            className="flex items-center justify-center gap-2 bg-violet-100 text-violet-700 py-3 rounded-xl font-bold hover:bg-violet-200 transition-colors">
            <MdEdit /> Edit Caption
          </button>
          <button onClick={() => deletePost(value?._id)} 
            className="flex items-center justify-center gap-2 bg-rose-50 text-rose-600 py-3 rounded-xl font-bold hover:bg-rose-100 transition-colors">
            {loading ? <LoadingAnimation /> : <><MdDelete /> Delete Post</>}
          </button>
        </div>
      </SimpleModal>

      <LikeModal isOpen={open} onClose={() => setOpen(false)} id={value?._id} />

      <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-xl shadow-purple-100/50 border border-white w-full max-w-lg overflow-hidden transition-all hover:shadow-2xl hover:shadow-purple-200/40">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5">
          <Link className="flex items-center gap-3" to={`/user/${value?.owner?._id}`}>
            <div className="relative">
              <img src={value?.owner?.profilePic?.url || "/default-avatar.png"} className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" alt="" />
              {onlineUsers?.includes(value?.owner?._id) && (
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></span>
              )}
            </div>
            <div>
              <p className="text-[#1E1B4B] font-black tracking-tight">{value?.owner?.name || "User"}</p>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">{formatDate}</p>
            </div>
          </Link>
          {value?.owner?._id === user?._id && (
            <button onClick={() => setShowModal(true)} className="text-slate-400 hover:text-violet-600 p-2 rounded-full transition-colors">
              <BsThreeDotsVertical size={20} />
            </button>
          )}
        </div>

        {/* Content */}
        <div className="px-5 pb-3">
          {showInput ? (
            <div className="flex flex-col gap-2 bg-violet-50 p-3 rounded-2xl">
              <input className="bg-transparent outline-none text-sm text-violet-900 font-medium" value={caption} onChange={(e) => setCaption(e.target.value)} autoFocus />
              <div className="flex justify-end gap-2">
                <button onClick={() => setShowInput(false)} className="text-[10px] font-black uppercase text-slate-400">Cancel</button>
                <button onClick={updateCaption} className="text-[10px] font-black uppercase text-violet-600">{captionLoading ? "..." : "Save"}</button>
              </div>
            </div>
          ) : (
            <p className="text-[#1E1B4B] text-sm leading-relaxed">{value?.caption}</p>
          )}
        </div>

        {/* Media */}
        <div className="relative group">
          {type === "post" ? (
            <img src={value?.post?.url} className="w-full aspect-square object-cover" alt="" />
          ) : (
            <video src={value?.post?.url} className="w-full max-h-[600px] bg-black" autoPlay muted loop controls />
          )}
        </div>

        {/* Actions */}
        <div className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-1.5 cursor-pointer group" onClick={likeHandler}>
                <span className={`text-2xl transition-transform active:scale-125 ${isLike ? "text-rose-500" : "text-slate-700 group-hover:text-rose-400"}`}>
                  {isLike ? <IoHeartSharp /> : <IoHeartOutline />}
                </span>
                <button onClick={(e) => { e.stopPropagation(); setOpen(true); }} className="text-xs font-black text-[#1E1B4B]">
                  {value?.likes?.length || 0}
                </button>
              </div>
              <div className="flex items-center gap-1.5 cursor-pointer group" onClick={() => setShow(!show)}>
                <BsChatFill className="text-xl text-slate-700 group-hover:text-violet-500 transition-colors" />
                <span className="text-xs font-black text-[#1E1B4B]">
                  {value?.comments?.length || 0}
                </span>
              </div>
            </div>
          </div>

          {/* Comment Section */}
          {show && (
            <form onSubmit={addCommentHandler} className="relative flex items-center mb-4 bg-slate-50 rounded-2xl p-1 px-3 border border-slate-100">
              <input type="text" className="flex-1 bg-transparent py-2 text-xs outline-none" placeholder="Write a comment..." value={comment} onChange={(e) => setComment(e.target.value)} required />
              <button className="text-violet-600 p-2 hover:scale-110 transition-transform" type="submit"><IoSend /></button>
            </form>
          )}

          <div className="space-y-3 max-h-[180px] overflow-y-auto no-scrollbar">
            {value?.comments?.length > 0 ? (
              value.comments.map((e) => (
                <Comment value={e} key={e._id} user={user} owner={value?.owner?._id} id={value?._id} />
              ))
            ) : (
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest text-center py-2">No comments yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostCard;

export const Comment = ({ value, user, owner, id }) => {
  const { deleteComment } = PostData();
  
  // Safely check for author and owner IDs
  const isAuthor = value?.user?._id === user?._id;
  const isPostOwner = owner === user?._id;

  return (
    <div className="flex items-start gap-3 group">
      <Link to={`/user/${value?.user?._id}`}>
        <img src={value?.user?.profilePic?.url || "/default-avatar.png"} className="w-7 h-7 rounded-full object-cover" alt="" />
      </Link>
      <div className="flex-1 bg-slate-50/50 p-2 px-3 rounded-2xl rounded-tl-none border border-slate-100">
        <div className="flex justify-between items-center">
          <p className="text-[11px] font-black text-[#1E1B4B]">{value?.user?.name || "Deleted User"}</p>
          {(isAuthor || isPostOwner) && (
            <button onClick={() => deleteComment(id, value?._id)} className="text-slate-300 hover:text-rose-500 transition-colors opacity-0 group-hover:opacity-100">
              <MdDelete size={14} />
            </button>
          )}
        </div>
        <p className="text-xs text-slate-600 mt-0.5">{value?.comment}</p>
      </div>
    </div>
  );
};