import React, { useContext, useState } from "react";
import { ChatContext } from "../context/ChatContext";
import assets from "../assets/Myassets";
import { useEffect } from "react";

const ChatContainer = () => {
  const { selectedUser } = useContext(ChatContext);
  const [typedMsg, setTypedMsg] = useState("");
  const { getMessages, sendMessage, messages} = useContext(ChatContext);
 
  const handleMessageInput = (e) => {
    setTypedMsg(e.target.value);
  };
  const handleSend = (e) => {
    e.preventDefault();
    sendMessage(typedMsg);
    console.log(typedMsg);
    setTypedMsg("");
  };

  useEffect(()=>{
    if(selectedUser){
      getMessages();
    }
  },[selectedUser])


  return (
    <>
      <div className="flex flex-col">
        {!selectedUser ? (
          <div className="flex justify-center items-center flex-col">
            <img src={assets.appLogo} className="bg-cover w-100 h-100"></img>

            <p id="text-blue" className="text-2xl">
              Start Chatting!
            </p>
          </div>
        ) : (
          <>
            <div
              id="nav"
              className="w-full p-1 flex items-center bg-neutral-900 rounded-tl-lg rounded-tr-lg opacity-90"
            >
              <div id="avatar" className="w-9 h-9 ml-1">
                <img
                  src={selectedUser.profilePic}
                  className="bg-contain rounded-full"
                />
              </div>

              <div id="username" className="ml-3">
                <p className="">{selectedUser.fullName}</p>
              </div>
            </div>

            <div id="chat-view" className="flex-1">
                //show the messages here

                
            </div>

            <div
              id="search"
              className="bg-neutral-900 w-full rounded-bl-lg rounded-br-lg opacity-60"
            >
              <form className="flex p-1">
                <input
                  type="text"
                  placeholder="Type something.."
                  className="p-2 ml-2 outline-none flex-1"
                  onChange={handleMessageInput}
                  value={typedMsg}
                />
                <button onClick={handleSend}>
                  <img src={assets.sendBtn} className="h-10 w-10"></img>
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
