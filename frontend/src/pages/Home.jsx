import React from "react";
import AddPost from "../components/AddPost";
import PostCard from "../components/PostCard";
import { PostData } from "../context/PostContext";
import { Loading } from "../components/Loading";

const Home = () => {
  const { posts, loading } = PostData();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fdfbff] via-[#f3e8ff] to-[#e9d5ff] pt-6 pb-20 px-4">
      {loading ? (
        <Loading />
      ) : (
        /* Centered feed container */
        <div className="max-w-[600px] mx-auto flex flex-col gap-8">
          
          {/* Add Post Section wrapped in a clean card */}
          <div className="bg-white/70 backdrop-blur-md rounded-3xl shadow-xl shadow-purple-100/50 border border-white p-2">
            <AddPost type="post" />
          </div>

          {/* Posts Feed */}
          <div className="flex flex-col gap-6">
            {posts && posts.length > 0 ? (
              posts.map((e) => (
                <div key={e._id} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                   <PostCard value={e} type={"post"} />
                </div>
              ))
            ) : (
              <div className="text-center py-20 bg-white/40 backdrop-blur-sm rounded-3xl border border-dashed border-purple-300">
                <p className="text-violet-700 font-bold text-lg">No Posts Yet</p>
                <p className="text-slate-500 text-sm">Be the first one to share something!</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
