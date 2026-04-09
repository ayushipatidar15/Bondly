import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { PostData } from "../context/PostContext";
import PostCard from "../components/PostCard";
import { FaArrowDownLong, FaArrowUp } from "react-icons/fa6";
import axios from "axios";
import { Loading } from "../components/Loading";
import { UserData } from "../context/UserContext";
import Modal from "../components/Modal";
import { SocketData } from "../context/SocketContext";

const UserAccount = ({ user: loggedInUser }) => {
  const navigate = useNavigate();
  const { posts, reels } = PostData();
  const [user, setUser] = useState([]);
  const params = useParams();
  const [loading, setLoading] = useState(true);

  async function fetchUser() {
    try {
      const { data } = await axios.get("/api/user/" + params.id);
      setUser(data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUser();
  }, [params.id]);

  let myPosts = posts ? posts.filter((post) => post.owner._id === user._id) : [];
  let myReels = reels ? reels.filter((reel) => reel.owner._id === user._id) : [];

  const [type, setType] = useState("post");
  const [index, setIndex] = useState(0);

  const prevReel = () => index !== 0 && setIndex(index - 1);
  const nextReel = () => index !== myReels.length - 1 && setIndex(index + 1);

  const [followed, setFollowed] = useState(false);
  const { followUser } = UserData();

  const followHandler = () => {
    setFollowed(!followed);
    followUser(user._id, fetchUser);
  };

  useEffect(() => {
    if (user.followers && user.followers.includes(loggedInUser._id)) setFollowed(true);
    else setFollowed(false);
  }, [user, loggedInUser._id]);

  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);
  const [followersData, setFollowersData] = useState([]);
  const [followingsData, setFollowingsData] = useState([]);

  async function followData() {
    try {
      const { data } = await axios.get("/api/user/followdata/" + user._id);
      setFollowersData(data.followers);
      setFollowingsData(data.followings);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    if (user._id) followData();
  }, [user]);

  const { onlineUsers } = SocketData();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fdfbff] via-[#f3e8ff] to-[#e9d5ff] pt-6 pb-20 px-4">
      {loading ? (
        <Loading />
      ) : (
        user && (
          <div className="max-w-4xl mx-auto flex flex-col items-center gap-10">
            {show && <Modal value={followersData} title={"Followers"} setShow={setShow} />}
            {show1 && <Modal value={followingsData} title={"Followings"} setShow={setShow1} />}

            {/* Premium Profile Card */}
            <div className="bg-white/70 backdrop-blur-lg border border-white w-full p-10 rounded-[2.5rem] shadow-2xl shadow-purple-200/50 flex flex-col md:flex-row gap-12 items-center">
              
              <div className="relative">
                <img
                  src={user.profilePic.url}
                  alt={user.name}
                  className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-white shadow-lg"
                />
                {onlineUsers.includes(user._id) && (
                  <span className="absolute bottom-4 right-4 w-6 h-6 bg-emerald-500 border-4 border-white rounded-full"></span>
                )}
              </div>

              <div className="flex-1 flex flex-col items-center md:items-start gap-4">
                <div className="text-center md:text-left">
                  <h2 className="text-3xl font-black text-[#1E1B4B] flex items-center gap-3">
                    {user.name}
                    {onlineUsers.includes(user._id) && (
                      <span className="text-[10px] bg-emerald-100 text-emerald-600 px-2 py-1 rounded-md uppercase tracking-wider font-bold">Online Now</span>
                    )}
                  </h2>
                  <p className="text-slate-500 font-medium">{user.email}</p>
                  <p className="text-slate-400 text-xs uppercase tracking-widest mt-1 font-bold">{user.gender}</p>
                </div>

                <div className="flex gap-8 border-y border-purple-100 py-4 w-full justify-center md:justify-start">
                  <div className="text-center cursor-pointer group" onClick={() => setShow(true)}>
                    <p className="font-black text-xl text-[#1E1B4B] group-hover:text-violet-600">{user.followers.length}</p>
                    <p className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">Followers</p>
                  </div>
                  <div className="text-center cursor-pointer group" onClick={() => setShow1(true)}>
                    <p className="font-black text-xl text-[#1E1B4B] group-hover:text-violet-600">{user.followings.length}</p>
                    <p className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">Following</p>
                  </div>
                </div>

                {user._id !== loggedInUser._id && (
                  <button
                    onClick={followHandler}
                    className={`w-full md:w-auto px-10 py-3 rounded-2xl font-bold transition-all transform active:scale-95 shadow-lg ${
                      followed 
                        ? "bg-rose-50 text-rose-600 border border-rose-100 hover:bg-rose-600 hover:text-white" 
                        : "bg-violet-600 text-white hover:bg-violet-700 shadow-violet-200"
                    }`}
                  >
                    {followed ? "Unfollow" : "Follow"}
                  </button>
                )}
              </div>
            </div>

            {/* Content Toggle */}
            <div className="w-full">
              <div className="flex justify-center gap-16 mb-10">
                <button 
                  onClick={() => setType("post")}
                  className={`relative pb-2 text-sm font-bold tracking-widest uppercase transition-all ${type === "post" ? "text-violet-700 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-1 after:bg-violet-600 after:rounded-full" : "text-slate-400 hover:text-slate-600"}`}
                >
                  Posts
                </button>
                <button 
                  onClick={() => setType("reel")}
                  className={`relative pb-2 text-sm font-bold tracking-widest uppercase transition-all ${type === "reel" ? "text-violet-700 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-1 after:bg-violet-600 after:rounded-full" : "text-slate-400 hover:text-slate-600"}`}
                >
                  Reels
                </button>
              </div>

              <div className="flex flex-col items-center gap-8">
                {type === "post" ? (
                  myPosts.length > 0 ? (
                    myPosts.map((e) => <PostCard type={"post"} value={e} key={e._id} />)
                  ) : (
                    <p className="text-slate-400 font-medium italic">No posts shared yet</p>
                  )
                ) : (
                  myReels.length > 0 ? (
                    <div className="flex flex-row items-center gap-6 animate-in zoom-in duration-300">
                       <PostCard type={"reel"} value={myReels[index]} key={myReels[index]._id} />
                       <div className="flex flex-col gap-4">
                         <button disabled={index === 0} onClick={prevReel} className={`p-4 rounded-full shadow-md transition-all ${index === 0 ? "bg-slate-100 text-slate-300" : "bg-white text-violet-600 hover:bg-violet-600 hover:text-white"}`}>
                           <FaArrowUp />
                         </button>
                         <button disabled={index === myReels.length - 1} onClick={nextReel} className={`p-4 rounded-full shadow-md transition-all ${index === myReels.length - 1 ? "bg-slate-100 text-slate-300" : "bg-white text-violet-600 hover:bg-violet-600 hover:text-white"}`}>
                           <FaArrowDownLong />
                         </button>
                       </div>
                    </div>
                  ) : (
                    <p className="text-slate-400 font-medium italic">No reels uploaded yet</p>
                  )
                )}
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
};

export default UserAccount;
