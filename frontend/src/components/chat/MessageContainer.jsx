import React, { useEffect, useRef, useState } from "react";
import { UserData } from "../../context/UserContext";
import axios from "axios";
import { LoadingAnimation } from "../Loading";
import Message from "./Message";
import MessageInput from "./MessageInput";
import { SocketData } from "../../context/SocketContext";

const MessageContainer = ({ selectedChat, setChats }) => {
  const [messages, setMessages] = useState([]);
  const { user } = UserData();
  const [loading, setLoading] = useState(false);
  const { socket } = SocketData();
  const messageContainerRef = useRef(null);

  useEffect(() => {
    socket.on("newMessage", (message) => {
      if (selectedChat._id === message.chatId) {
        setMessages((prev) => [...prev, message]);
      }

      setChats((prev) => {
        return prev.map((chat) => {
          if (chat._id === message.chatId) {
            return {
              ...chat,
              latestMessage: {
                text: message.text,
                sender: message.sender,
              },
            };
          }
          return chat;
        });
      });
    });

    return () => socket.off("newMessage");
  }, [socket, selectedChat, setChats]);

  async function fetchMessages() {
    setLoading(true);
    try {
      const { data } = await axios.get(
        "/api/messages/" + selectedChat.users[0]._id
      );
      setMessages(data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }

  useEffect(() => {
    if (selectedChat) fetchMessages();
  }, [selectedChat]);

  useEffect(() => {
    if (messageContainerRef.current) {
      messageContainerRef.current.scrollTop = messageContainerRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex flex-col h-full bg-white/40 backdrop-blur-md rounded-[2rem] border border-white overflow-hidden shadow-2xl shadow-purple-100/50">
      {selectedChat ? (
        <>
          {/* Header */}
          <div className="flex w-full h-20 items-center justify-between px-6 bg-white/60 border-b border-purple-50 backdrop-blur-md z-10">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img
                  src={selectedChat.users[0].profilePic.url}
                  className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                  alt=""
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></span>
              </div>
              <div className="flex flex-col">
                <span className="font-black text-[#1E1B4B] tracking-tight">{selectedChat.users[0].name}</span>
                <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest">Active Now</span>
              </div>
            </div>
            
            <button className="p-2 text-slate-400 hover:text-violet-600 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 relative">
            {loading ? (
              <div className="flex items-center justify-center h-full">
                <LoadingAnimation />
              </div>
            ) : (
              <div
                ref={messageContainerRef}
                className="absolute inset-0 flex flex-col gap-2 p-6 overflow-y-auto no-scrollbar scroll-smooth"
              >
                {/* Visual "Start of Chat" indicator */}
                <div className="flex flex-col items-center my-10 space-y-2">
                    <img src={selectedChat.users[0].profilePic.url} className="w-20 h-20 rounded-full opacity-20 grayscale" alt="" />
                    <p className="text-slate-400 text-xs font-medium">This is the start of your journey with {selectedChat.users[0].name}</p>
                </div>

                {messages &&
                  messages.map((e) => (
                    <Message
                      key={e._id}
                      message={e.text}
                      ownMessage={e.sender === user._id}
                    />
                  ))}
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white/60 backdrop-blur-md border-t border-purple-50">
            <MessageInput
              setMessages={setMessages}
              selectedChat={selectedChat}
            />
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center h-full text-center p-10 space-y-4">
          <div className="w-20 h-20 bg-violet-100 rounded-full flex items-center justify-center text-violet-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <h3 className="text-xl font-black text-[#1E1B4B]">Select a conversation</h3>
          <p className="text-slate-500 max-w-xs">Pick a friend from the sidebar to start bonding!</p>
        </div>
      )}
    </div>
  );
};

export default MessageContainer;
