import React, { useContext, useState, useEffect, useRef } from "react";
import { ChatContext } from "../context/ChatContext";
import { AuthContext } from "../context/AuthContext";
import assets from "../assets/Myassets";
import MessageTile from "./messageTile";

const ChatContainer = () => {
  const { selectedUser, messages, sendMessage } = useContext(ChatContext);
  const { onlineUsers } = useContext(AuthContext);
  const [typedMsg, setTypedMsg] = useState("");
  const bottomRef = useRef(null);

  const handleMessageInput = (e) => {
    setTypedMsg(e.target.value);
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!typedMsg.trim()) return;
    sendMessage(typedMsg.trim());
    setTypedMsg("");
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const isSelectedOnline = selectedUser
    ? onlineUsers.some((id) => String(id) === String(selectedUser._id))
    : false;

  const initials = selectedUser?.fullName
    ? selectedUser.fullName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?";

  return (
    <>
      <div className="flex flex-col h-full min-h-0">
        {!selectedUser ? (
          <div className="flex justify-center items-center flex-col h-full gap-4">
            <img src={assets.appLogo} alt="Prismora Logo" className="w-28 h-28 object-contain" />
            <div className="text-center">
              <h3 className="text-xl font-bold bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">Welcome to Prismora</h3>
              <p className="text-gray-400 text-sm mt-1">Select a conversation to start chatting</p>
            </div>
          </div>
        ) : (
          <>
            <div
              id="nav"
              className="w-full px-4 py-2.5 flex items-center bg-neutral-900/90 border-b border-neutral-800 rounded-tl-lg rounded-tr-lg"
            >
              <div id="avatar" className="relative w-9 h-9 flex-shrink-0">
                {selectedUser.profilePic ? (
                  <img
                    src={selectedUser.profilePic}
                    alt={selectedUser.fullName}
                    className="w-9 h-9 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
                    {initials}
                  </div>
                )}
                {isSelectedOnline && (
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-neutral-900 rounded-full" />
                )}
              </div>

              <div id="username" className="ml-3 flex flex-col">
                <p className="text-sm font-semibold text-white">{selectedUser.fullName}</p>
                <span
                  className={`text-[11px] ${
                    isSelectedOnline ? "text-green-400" : "text-gray-500"
                  }`}
                >
                  {isSelectedOnline ? "Online" : "Offline"}
                </span>
              </div>
            </div>

            <div
              id="chat-view"
              className="flex-1 overflow-y-auto p-4 space-y-2"
            >
              {messages && messages.length > 0 ? (
                messages.map((message, idx) => {
                  const isIncoming = String(message.senderId) === String(selectedUser._id);
                  return (
                    <div
                      key={message._id || `msg-${idx}`}
                      className={`flex w-full ${isIncoming ? "justify-start" : "justify-end"}`}
                    >
                      <MessageTile message={message} isOwn={!isIncoming} />
                    </div>
                  );
                })
              ) : (
                <div className="flex h-full items-center justify-center text-gray-500 text-sm">
                  No messages yet. Say hello!
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            <div
              id="search"
              className="bg-neutral-900/90 border-t border-neutral-800 w-full rounded-bl-lg rounded-br-lg p-2"
            >
              <form className="flex items-center gap-2" onSubmit={handleSend}>
                <input
                  type="text"
                  placeholder="Type a message..."
                  className="p-2.5 px-4 outline-none flex-1 bg-neutral-800/80 text-white placeholder-gray-400 rounded-xl text-sm border border-neutral-700/60 focus:border-blue-500 transition-colors"
                  onChange={handleMessageInput}
                  value={typedMsg}
                />
                <button
                  type="submit"
                  disabled={!typedMsg.trim()}
                  className="p-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:hover:bg-blue-600 transition-colors cursor-pointer"
                  title="Send message"
                >
                  <img src={assets.sendBtn} alt="Send" className="h-5 w-5" />
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default ChatContainer;
