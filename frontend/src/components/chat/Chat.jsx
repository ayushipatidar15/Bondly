import React from "react";
import { UserData } from "../../context/UserContext";
import { BsSendCheck } from "react-icons/bs";

const Chat = ({ chat, setSelectedChat, isOnline }) => {
  const { user: loggedInUser } = UserData();
  let user;
  if (chat) user = chat.users[0];

  return (
    <div className="w-full px-2">
      {user && (
        <div
          className="group flex items-center justify-between p-3 mb-2 rounded-2xl cursor-pointer transition-all duration-200 hover:bg-white hover:shadow-md border border-transparent hover:border-purple-100"
          onClick={() => setSelectedChat(chat)}
        >
          <div className="flex items-center gap-3 w-full">
            {/* Avatar with Online Ring */}
            <div className="relative">
              <img
                src={user.profilePic.url}
                alt={user.name}
                className={`w-12 h-12 rounded-full object-cover border-2 ${
                  isOnline ? "border-emerald-400" : "border-slate-200"
                }`}
              />
              {isOnline && (
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"></span>
              )}
            </div>

            {/* Name and Message Preview */}
            <div className="flex flex-col flex-1 overflow-hidden">
              <div className="flex justify-between items-center">
                <span className="font-bold text-[#1E1B4B] group-hover:text-violet-700 transition-colors truncate">
                  {user.name}
                </span>
                {/* Optional: You could add a time stamp here later */}
              </div>
              
              <div className="flex items-center gap-1.5 text-slate-500 text-sm truncate">
                {chat.latestMessage && (
                  <>
                    {loggedInUser._id === chat.latestMessage.sender && (
                      <BsSendCheck className="text-violet-500 shrink-0" />
                    )}
                    <span className="truncate italic">
                      {chat.latestMessage.text.length > 25
                        ? `${chat.latestMessage.text.slice(0, 25)}...`
                        : chat.latestMessage.text}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chat;