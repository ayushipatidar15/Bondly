import axios from "axios";
import { createContext, useContext, useEffect, useState, useCallback } from "react";
import toast, { Toaster } from "react-hot-toast";

const UserContext = createContext();

export const UserContextProvider = ({ children }) => {
  // Initialize user as null rather than an empty array for better conditional checks
  const [user, setUser] = useState(null);
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(true);

  // fetchUser is memoized to avoid redundant re-renders in other contexts
  const fetchUser = useCallback(async () => {
    try {
      const { data } = await axios.get("/api/user/me");
      setUser(data);
      setIsAuth(true);
    } catch (error) {
      console.log("Session expired or no user found");
      setIsAuth(false);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  async function registerUser(formdata, navigate, fetchPosts) {
    setLoading(true);
    try {
      const { data } = await axios.post("/api/auth/register", formdata);
      toast.success(data.message);
      setIsAuth(true);
      setUser(data.user);
      navigate("/");
      if (fetchPosts) fetchPosts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  async function loginUser(email, password, navigate, fetchPosts) {
    setLoading(true);
    try {
      const { data } = await axios.post("/api/auth/login", { email, password });
      toast.success(data.message);
      setIsAuth(true);
      setUser(data.user);
      navigate("/");
      if (fetchPosts) fetchPosts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  async function logoutUser(navigate) {
    try {
      const { data } = await axios.get("/api/auth/logout");
      toast.success(data.message);
      setUser(null);
      setIsAuth(false);
      navigate("/login");
    } catch (error) {
      toast.error("Logout failed");
    }
  }

  async function followUser(id, refreshProfile) {
    try {
      const { data } = await axios.post("/api/user/follow/" + id);
      toast.success(data.message);
      // We refresh the current user to update their following count
      fetchUser(); 
      // If a specific profile refresh function is passed, call it
      if (refreshProfile) refreshProfile();
    } catch (error) {
      toast.error(error.response?.data?.message || "Error following user");
    }
  }

  async function updateProfilePic(id, formdata, setFile) {
    try {
      const { data } = await axios.put("/api/user/" + id, formdata);
      toast.success(data.message);
      fetchUser();
      if (setFile) setFile(null);
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    }
  }

  async function updateProfileName(id, name, setShowInput) {
    try {
      const { data } = await axios.put("/api/user/" + id, { name });
      toast.success(data.message);
      fetchUser();
      if (setShowInput) setShowInput(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    }
  }

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return (
    <UserContext.Provider
      value={{
        loginUser,
        isAuth,
        setIsAuth,
        user,
        setUser,
        loading,
        logoutUser,
        registerUser,
        followUser,
        updateProfilePic,
        updateProfileName,
        fetchUser,
      }}
    >
      {children}
      <Toaster 
        position="top-center"
        toastOptions={{
          style: {
            background: 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(10px)',
            color: '#1E1B4B',
            borderRadius: '1rem',
            border: '1px solid white',
            fontWeight: '600'
          },
        }}
      />
    </UserContext.Provider>
  );
};

export const UserData = () => useContext(UserContext);