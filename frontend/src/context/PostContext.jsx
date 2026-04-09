import axios from "axios";
import { createContext, useContext, useEffect, useState, useCallback } from "react";
import toast from "react-hot-toast";

const PostContext = createContext();

export const PostContextProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [reels, setReels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addLoading, setAddLoading] = useState(false);

  // Memoized fetch for efficiency
  const fetchPosts = useCallback(async () => {
    try {
      const { data } = await axios.get("/api/post/all");
      setPosts(data.posts);
      setReels(data.reels);
    } catch (error) {
      console.error("Error fetching content:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  async function addPost(formdata, setFile, setFilePrev, setCaption, type) {
    setAddLoading(true);
    try {
      const { data } = await axios.post(`/api/post/new?type=${type}`, formdata);
      toast.success(data.message);
      
      // Reset form states
      setFile("");
      setFilePrev("");
      setCaption("");
      
      await fetchPosts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Upload failed");
    } finally {
      setAddLoading(false);
    }
  }

  // OPTIMISTIC LIKE: Toggle UI immediately, then sync with DB
  async function likePost(id) {
    try {
      const { data } = await axios.post("/api/post/like/" + id);
      // We update the local state without a full fetch to keep it snappy
      setPosts((prev) => 
        prev.map(post => post._id === id ? { ...post, likes: data.likes } : post)
      );
      setReels((prev) => 
        prev.map(reel => reel._id === id ? { ...reel, likes: data.likes } : reel)
      );
    } catch (error) {
      toast.error("Action failed");
    }
  }

  async function addComment(id, comment, setComment, setShow) {
    try {
      const { data } = await axios.post("/api/post/comment/" + id, { comment });
      toast.success(data.message);
      setComment("");
      setShow(false);
      fetchPosts(); // Refresh to show new comment with user data
    } catch (error) {
      toast.error(error.response?.data?.message || "Comment failed");
    }
  }

  async function deletePost(id) {
    setLoading(true);
    try {
      const { data } = await axios.delete("/api/post/" + id);
      toast.success(data.message);
      // Optimistically remove from UI
      setPosts(prev => prev.filter(p => p._id !== id));
      setReels(prev => prev.filter(r => r._id !== id));
    } catch (error) {
      toast.error("Delete failed");
    } finally {
      setLoading(false);
    }
  }

  async function deleteComment(id, commentId) {
    try {
      const { data } = await axios.delete(`/api/post/comment/${id}?commentId=${commentId}`);
      toast.success(data.message);
      fetchPosts();
    } catch (error) {
      toast.error("Could not delete comment");
    }
  }

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  return (
    <PostContext.Provider
      value={{
        reels,
        posts,
        addPost,
        likePost,
        addComment,
        loading,
        addLoading,
        fetchPosts,
        deletePost,
        deleteComment,
      }}
    >
      {children}
    </PostContext.Provider>
  );
};

export const PostData = () => useContext(PostContext);
