import React from "react";
import SideBar from "../components/LeftSidebar/SideBar";
import ChatContainer from "../components/ChatContainer";

const HomePage = () => {
  return (
    <div className="flex w-full h-screen justify-center items-center p-4">
      <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-4 overflow-hidden h-[85vh] backdrop-blur-2xl w-[90vw] max-w-6xl border border-neutral-800 bg-neutral-950/70 shadow-2xl rounded-2xl transition-all duration-300">
        <SideBar />
        <ChatContainer />
      </div>
    </div>
  );
};

export default HomePage;
