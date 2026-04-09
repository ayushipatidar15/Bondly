import { createContext, useContext, useEffect, useState } from "react";
import io from "socket.io-client";
import { UserData } from "./UserContext";

// In production, this would be your deployed server URL
const EndPoint = "http://localhost:8000";

const SocketContext = createContext();

export const SocketContextProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);

  const { user, isAuth } = UserData();

  useEffect(() => {
    // Only connect if the user is authenticated and has an ID
    if (isAuth && user?._id) {
      const socketInstance = io(EndPoint, {
        query: {
          userId: user._id,
        },
        // Ensures the connection doesn't stay open if the tab is inactive for too long
        reconnectionAttempts: 5, 
      });

      setSocket(socketInstance);

      // Listen for the list of online user IDs from the server
      socketInstance.on("getOnlineUsers", (users) => {
        setOnlineUsers(users);
      });

      // Error handling for the connection
      socketInstance.on("connect_error", (err) => {
        console.error("Socket connection error:", err.message);
      });

      return () => {
        socketInstance.close();
        setSocket(null);
      };
    } else {
      // If user logs out, close any existing socket
      if (socket) {
        socket.close();
        setSocket(null);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuth, user?._id]);

  return (
    <SocketContext.Provider value={{ socket, onlineUsers }}>
      {children}
    </SocketContext.Provider>
  );
};

export const SocketData = () => useContext(SocketContext);