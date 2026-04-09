import React, { useEffect, useState } from "react";
import { ChatData } from "../context/ChatContext";
import axios from "axios";
import { FaSearch } from "react-icons/fa";
import Chat from "../components/chat/Chat";
import MessageContainer from "../components/chat/MessageContainer";
import { SocketData } from "../context/SocketContext";

const ChatPage = ({ user }) => {
  const { createChat, selectedChat, setSelectedChat, chats, setChats } = ChatData();

  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState(false);

  async function fetchAllUsers() {
    try {
      const { data } = await axios.get("/api/user/all?search=" + query);
      setUsers(data);
    } catch (error) {
      console.log(error);
    }
  }

  const getAllChats = async () => {
    try {
      const { data } = await axios.get("/api/messages/chats");
      setChats(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAllUsers();
  }, [query]);

  useEffect(() => {
    getAllChats();
  }, []);

  async function createNewChat(id) {
    await createChat(id);
    setSearch(false);
    getAllChats();
  }

  const { onlineUsers, socket } = SocketData();

  return (
    // Main Container with refined Background
    <div className="min-h-screen bg-gradient-to-br from-[#fdfbff] via-[#f3e8ff] to-[#e9d5ff] p-4 md:p-8">
      <div className="max-w-6xl mx-auto h-[85vh] flex gap-6">

        {/* LEFT SIDEBAR: Chat List & Search */}
        <div className="w-full md:w-[350px] bg-white/70 backdrop-blur-md rounded-3xl shadow-xl flex flex-col overflow-hidden border border-white">

          {/* Top Header in Sidebar */}
          <div className="p-6 border-b border-purple-100 bg-white/50">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-2xl font-black text-[#1E1B4B]">Messages</h1>
              <button
                className={`transition-all p-3 rounded-2xl shadow-md ${search ? "bg-rose-500 text-white" : "bg-violet-600 text-white hover:bg-violet-700"
                  }`}
                onClick={() => setSearch(!search)}
              >
                {search ? "X" : <FaSearch />}
              </button>
            </div>

            {search && (
              <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                <input
                  type="text"
                  className="w-full bg-white border-none ring-1 ring-purple-100 focus:ring-2 focus:ring-violet-400 p-3 rounded-xl outline-none text-sm transition shadow-inner"
                  placeholder="Search people..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            )}
          </div>

          {/* Chat List Area */}
          <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
            {search ? (
              <div className="flex flex-col gap-2">
                {users && users.length > 0 ? (
                  users.map((e) => (
                    <div
                      key={e._id}
                      onClick={() => createNewChat(e._id)}
                      className="group flex items-center gap-3 p-3 rounded-2xl hover:bg-violet-600 hover:text-white transition-all cursor-pointer bg-white/50 shadow-sm border border-purple-50"
                    >
                      <img
                        src={e.profilePic.url}
                        className="w-10 h-10 rounded-full object-cover border-2 border-white"
                        alt=""
                      />
                      <span className="font-bold text-[#1E1B4B] group-hover:text-white">
                        {e.name}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-slate-400 mt-10">No users found</p>
                )}
              </div>
            ) : (
              <div className="flex flex-col gap-1">
                {chats.length > 0 ? (
                  chats?.map((e) => {
                    const user = e.users?.[0];

                    if (!user) return null;

                    return (
                      <Chat
                        key={e._id}
                        chat={e}
                        setSelectedChat={setSelectedChat}
                        isOnline={onlineUsers?.includes(user._id)}
                      />
                    );
                  })
                ) : (
                  <p className="text-center text-slate-400 mt-10">Your inbox is empty</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT SIDE: Message Container */}
        <div className="hidden md:flex flex-1 bg-white/40 backdrop-blur-sm rounded-3xl shadow-xl border border-white overflow-hidden">
          {selectedChat === null ? (
            <div className="flex flex-col items-center justify-center w-full h-full p-10 text-center">
              <div className="bg-white p-6 rounded-full shadow-lg mb-6 text-4xl">👋</div>
              <h2 className="text-3xl font-black text-[#1E1B4B] mb-2">Hello, {user.name}</h2>
              <p className="text-slate-500 font-medium max-w-xs">
                Select a contact from the left to start a conversation or search for someone new.
              </p>
            </div>
          ) : (
            <div className="w-full h-full">
              <MessageContainer selectedChat={selectedChat} setChats={setChats} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatPage;

