import axios from "axios";
import { createContext, useContext, useState, useCallback } from "react";
import toast from "react-hot-toast";

const ChatContext = createContext();

export const ChatContextProvider = ({ children }) => {
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [loadingChats, setLoadingChats] = useState(false);

  // Memoized fetch to prevent unnecessary re-renders in components
  const fetchChats = useCallback(async () => {
    setLoadingChats(true);
    try {
      const { data } = await axios.get("/api/messages/chats");
      setChats(data);
    } catch (error) {
      console.error("Error fetching chats:", error);
      // Silent error for background fetching, or toast if critical
    } finally {
      setLoadingChats(false);
    }
  }, []);

  async function createChat(id) {
    try {
      const { data } = await axios.post("/api/messages", {
        recieverId: id,
        message: "👋 Hii!", // Made the default greeting a bit friendlier
      });

      // Update local chats state immediately so the UI feels snappy
      setChats((prev) => {
        const exists = prev.find((c) => c._id === data._id);
        if (exists) return prev;
        return [data, ...prev];
      });

      // Automatically focus the new chat
      setSelectedChat(data);
      
      return data; // Return data so components can navigate if needed
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Could not start conversation";
      toast.error(errorMsg);
      console.error(error);
    }
  }

  return (
    <ChatContext.Provider
      value={{ 
        createChat, 
        selectedChat, 
        setSelectedChat, 
        chats, 
        setChats, 
        fetchChats, 
        loadingChats 
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const ChatData = () => useContext(ChatContext);