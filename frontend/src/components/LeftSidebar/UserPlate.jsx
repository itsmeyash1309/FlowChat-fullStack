import React, { use, useContext, useEffect } from "react";
import assets from "../../assets/Myassets";
import { AuthContext } from "../../context/AuthContext";
import { ChatContext } from "../../context/ChatContext";

const UserPlate = ({ avatar_img, username, user, unseenMessagesCount }) => {
  const {onlineUsers} = useContext(AuthContext);
  const {users, getUsers, getMessages, unseenMessages} = useContext(ChatContext);


  return (
    <>
      <div className="flex mt-2 mb-4 w-full hover:bg-neutral-900 rounded-3xl p-1 transition-colors duration-400">
        <div id="avatar" className="h-10 w-10 ml-2">
          {/* <img src={avatar_img} className="bg-contain rounded-full"></img> */}
        </div>
        <div className="flex items-center justify-between w-full">
          <div id="name" className="flex flex-col flex-1 ml-2">
            <p className="">{username}</p>

            {onlineUsers.includes(user._id) ? (
              <span className="font-light text-xs" id="text-green">
                Online
              </span>
            ) : (
              <span className="font-light text-xs text-gray-500">Offline</span>
            )}
          </div>

          {unseenMessagesCount > 0 && (
            <div
              className="flex items-center justify-center 
                    min-w-5 h-5 px-1 
                    bg-green-500 text-white 
                    text-xs rounded-full"
            >
              {unseenMessagesCount}
            </div>
          )}
        </div>

        <div id="unseen-msgs-count">
          {unseenMessages[user._id] && (
            <p className="">{unseenMessages[user._id]}</p>
          )}
        </div>
      </div>
    </>
  );
};

export default UserPlate;
