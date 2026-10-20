import React, { useContext, useState, useEffect } from "react";
import UserPlate from "./UserPlate";
import { ChatContext } from "../../context/ChatContext";
import { AuthContext } from "../../context/AuthContext";
import assets from "../../assets/Myassets";

const SideBar = () => {
  const { logOut } = useContext(AuthContext);
  const [input, setInput] = useState("");
  const [showMenu, setShowMenu] = useState(false);

  const { users, getUsers, setSelectedUser, unseenMessages } = useContext(ChatContext);

  const toggleShowMenu = () => {
    setShowMenu((prev) => !prev);
  };

  const handleInput = (e) => {
    setInput(e.target.value);
  };

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  const filteredUsers = users.filter((u) =>
    (u.fullName || "").toLowerCase().includes(input.toLowerCase().trim())
  );

  return (
    <>
      <div id="root-container" className="flex flex-col gap-2 h-full">
        <div className="h-15 w-full relative flex items-center justify-center">
          <span
            id="sidebar-name"
            className="w-full h-full flex justify-center items-center gap-2"
          >
            <img src={assets.appLogo} alt="Prismora" className="w-8 h-8 object-contain" />
            <h2 className="inline-block font-extrabold text-2xl tracking-wide bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">
              Prismora
            </h2>
          </span>
          <button
            onClick={toggleShowMenu}
            className="absolute right-7 text-2xl hover:bg-neutral-800 p-1 rounded-full cursor-pointer transition-colors"
            title="Options"
          >
            ⋮
          </button>
          {showMenu && (
            <div className="absolute right-6 top-12 bg-neutral-800 border border-neutral-700 shadow-xl rounded-lg py-1 px-2 z-50">
              <button
                onClick={() => {
                  setShowMenu(false);
                  logOut();
                }}
                className="text-sm text-red-400 hover:text-red-300 hover:bg-neutral-700 w-full text-left px-3 py-1.5 rounded transition-colors cursor-pointer"
              >
                Log Out
              </button>
            </div>
          )}
        </div>

        <div id="sidebar-search" className="flex justify-center items-center">
          <input
            value={input}
            onChange={handleInput}
            placeholder="Search here.."
            className="backdrop-blur-2xl outline-none border border-gray-700 bg-neutral-900/60 text-white placeholder-gray-400 w-[90%] rounded-2xl p-1.5 pl-4 text-sm"
          />
        </div>

        <div id="userList" className="flex-1 overflow-y-auto px-2">
          {filteredUsers.length === 0 ? (
            <div className="text-center text-gray-500 text-sm mt-8">
              {input ? "No users found" : "No users available"}
            </div>
          ) : (
            filteredUsers.map((userData) => (
              <div
                key={userData._id}
                onClick={() => setSelectedUser(userData)}
                className="cursor-pointer"
              >
                <UserPlate
                  user={userData}
                  avatar_img={userData.profilePic}
                  username={userData.fullName}
                  unseenCount={unseenMessages[userData._id] || 0}
                />
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default SideBar;
