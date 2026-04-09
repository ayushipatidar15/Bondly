import React, { useState } from "react";
import { ChatData } from "../../context/ChatContext";
import toast from "react-hot-toast";
import axios from "axios";
import { IoSend } from "react-icons/io5"; // Import a nice send icon
import { HiOutlineEmojiHappy } from "react-icons/hi"; // Extra decorative icon

const MessageInput = ({ setMessages, selectedChat }) => {
  const [textMsg, setTextMsg] = useState("");
  const { setChats } = ChatData();

  const handleMessage = async (e) => {
    e.preventDefault();
    if (!textMsg.trim()) return;

    try {
      const { data } = await axios.post("/api/messages", {
        message: textMsg,
        recieverId: selectedChat.users[0]._id,
      });

      setMessages((message) => [...message, data]);
      const currentMsg = textMsg; // Keep a reference for the context update
      setTextMsg("");

      setChats((prev) => {
        return prev.map((chat) => {
          if (chat._id === selectedChat._id) {
            return {
              ...chat,
              latestMessage: {
                text: currentMsg,
                sender: data.sender,
              },
            };
          }
          return chat;
        });
      });
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Failed to send message");
    }
  };

  return (
    <div className="w-full">
      <form 
        onSubmit={handleMessage}
        className="relative flex items-center bg-white/80 backdrop-blur-md border border-purple-100 rounded-[2rem] p-1.5 shadow-lg shadow-purple-100/50 focus-within:ring-2 focus-within:ring-violet-300 transition-all"
      >
        {/* Emoji/Plus Decorator */}
        <button 
          type="button" 
          className="p-3 text-slate-400 hover:text-violet-500 transition-colors"
        >
          <HiOutlineEmojiHappy size={24} />
        </button>

        <input
          type="text"
          placeholder="Type your message..."
          className="flex-1 bg-transparent border-none outline-none py-3 px-2 text-[#1E1B4B] font-medium placeholder:text-slate-400 text-sm"
          value={textMsg}
          onChange={(e) => setTextMsg(e.target.value)}
          required
        />

        {/* Floating Send Button */}
        <button 
          type="submit" 
          className="bg-violet-600 hover:bg-violet-700 text-white p-3.5 rounded-full shadow-md shadow-violet-200 transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center"
        >
          <IoSend size={18} className="ml-0.5" />
        </button>
      </form>
      
      <p className="text-[10px] text-center mt-2 text-slate-400 font-bold uppercase tracking-widest opacity-50">
        Press Enter to send
      </p>
    </div>
  );
};

export default MessageInput;