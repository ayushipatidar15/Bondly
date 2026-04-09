import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AiOutlineHome, AiFillHome } from "react-icons/ai";
import { BsCameraReelsFill, BsCameraReels } from "react-icons/bs";
import { IoSearchCircleOutline, IoSearchCircle } from "react-icons/io5";
import {
  IoChatbubbleEllipses,
  IoChatbubbleEllipsesOutline,
} from "react-icons/io5";
import { RiAccountCircleFill, RiAccountCircleLine } from "react-icons/ri";

const NavigationBar = () => {
  const location = useLocation();
  const [tab, setTab] = useState(location.pathname);

  // Sync tab state with URL changes (back button support)
  useEffect(() => {
    setTab(location.pathname);
  }, [location.pathname]);

  const navLinks = [
    { path: "/", activeIcon: <AiFillHome />, inactiveIcon: <AiOutlineHome />, label: "Home" },
    { path: "/reels", activeIcon: <BsCameraReelsFill />, inactiveIcon: <BsCameraReels />, label: "Reels" },
    { path: "/search", activeIcon: <IoSearchCircle />, inactiveIcon: <IoSearchCircleOutline />, label: "Search" },
    { path: "/chat", activeIcon: <IoChatbubbleEllipses />, inactiveIcon: <IoChatbubbleEllipsesOutline />, label: "Chat" },
    { path: "/account", activeIcon: <RiAccountCircleFill />, inactiveIcon: <RiAccountCircleLine />, label: "Profile" },
  ];

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[90%] max-w-lg z-[200]">
      <nav className="bg-white/70 backdrop-blur-xl border border-white/50 rounded-[2.5rem] py-3 px-6 shadow-2xl shadow-purple-200/50">
        <div className="flex justify-between items-center">
          {navLinks.map((link) => {
            const isActive = tab === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setTab(link.path)}
                className="relative flex flex-col items-center group"
              >
                {/* Active Glow Effect */}
                {isActive && (
                  <div className="absolute -top-2 w-1 h-1 bg-violet-600 rounded-full shadow-[0_0_10px_#7c3aed]"></div>
                )}

                <span className={`text-2xl transition-all duration-300 transform ${
                  isActive 
                    ? "text-violet-600 scale-110" 
                    : "text-slate-400 group-hover:text-violet-400 group-hover:scale-105"
                }`}>
                  {isActive ? link.activeIcon : link.inactiveIcon}
                </span>

                {/* Optional Label (shown only when active or hover) */}
                <span className={`text-[8px] font-black uppercase tracking-widest mt-1 transition-all duration-300 ${
                  isActive ? "text-violet-600 opacity-100" : "opacity-0"
                }`}>
                  {link.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default NavigationBar;
