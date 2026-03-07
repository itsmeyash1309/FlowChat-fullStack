import React, { useContext, useState } from "react";
import assets from "../../assets/Myassets";
import UserPlate from "./UserPlate";
import { userDummyData } from "../../assets/Myassets";
import { ChatContext } from "../../context/ChatContext";
import { AuthContext } from "../../context/AuthContext";
import { useEffect } from "react";

const SideBar = () => {
  const { logOut, onlineUsers } = useContext(AuthContext);
  const [input, setInput] = useState(null);
  const { setSelectedUser } = useContext(ChatContext);
  const [showMenu, setShowMenu] = useState(false);

  //import sidebar users from server
  const {users, getUsers, getMessages, unseenMessages, setUnseenMessages} = useContext(ChatContext);

  const toggleShowMenu = () => {
    setShowMenu((prev) => !prev);
  };

  const handleInput = (e) => {
    setInput(e.target.value);
  };

  useEffect(()=>{
    getUsers();
  },[]);

  useEffect(()=>{
    getUsers();
  },[onlineUsers])



  return (
    <>
      <div id="root-container" className="flex flex-col gap-2">
        <div className="h-15 w-full relative flex items-center justify-center">
          <span
            id="sidebar-name"
            className="w-full h-full flex justify-center items-center"
          >
            <h2 className="inline-block font-bold text-2xl">Flow</h2>
            <h2 className="inline-block font-bold text-2xl">Chat</h2>
          </span>
          <button
            onClick={toggleShowMenu}
            className="absolute right-7 text-2xl hover:bg-neutral-900 cursor-pointer"
          >
            ⋮
          </button>
          {showMenu && (
            <div className="absolute right-0.5 bottom-0.5 bg-gray-500">
              <button onClick={() => logOut()}>LogOut</button>
            </div>
          )}
        </div>

        <div id="sidebar-search" className="flex justify-center items-center">
          <input
            onChange={handleInput}
            placeholder="Search here.."
            className="backdrop-blur-2xl outline-none border border-gray-700 w-[90%] rounded-2xl p-1 pl-5"
          />
        </div>

        <div id="userList">
          {users.map((userData) => (
            <div key={userData._id} onClick={() =>setSelectedUser(userData)}>
              <UserPlate
                user = {userData}
                avatar_img={userData.profilePic}
                username={userData.fullName}
                unseenMessagesCount={unseenMessages[userData._id] || 0}
              />
            </div>)
          )}
        </div>
      </div>
    </>
  );
};

export default SideBar;
