import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const UserPlate = ({ avatar_img, username, user, unseenCount }) => {
  const { onlineUsers } = useContext(AuthContext);

  const isOnline = onlineUsers.some((id) => String(id) === String(user._id));
  const initials = username
    ? username
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?";

  return (
    <>
      <div className="flex items-center my-1.5 w-full hover:bg-neutral-800/80 rounded-2xl p-2 transition-colors duration-200">
        <div id="avatar" className="relative h-10 w-10 flex-shrink-0">
          {avatar_img ? (
            <img
              src={avatar_img}
              alt={username}
              className="h-10 w-10 rounded-full object-cover"
            />
          ) : (
            <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold text-sm">
              {initials}
            </div>
          )}
          {isOnline && (
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-neutral-900 rounded-full" />
          )}
        </div>

        <div className="flex items-center justify-between w-full ml-3 min-w-0">
          <div id="name" className="flex flex-col min-w-0 flex-1">
            <p className="text-white font-medium text-sm truncate">{username}</p>
            <span
              className={`text-xs ${
                isOnline ? "text-green-400 font-normal" : "text-gray-500 font-light"
              }`}
            >
              {isOnline ? "Online" : "Offline"}
            </span>
          </div>

          {unseenCount > 0 && (
            <div
              className="flex items-center justify-center 
                    min-w-5 h-5 px-1.5 
                    bg-green-500 text-white 
                    text-xs font-bold rounded-full ml-2 flex-shrink-0"
            >
              {unseenCount}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default UserPlate;
