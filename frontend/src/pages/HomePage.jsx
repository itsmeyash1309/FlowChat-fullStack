import React, { use, useEffect, useState } from "react";
import SideBar from "../components/LeftSidebar/SideBar";
import ChatContainer from "../components/ChatContainer";
import RightSideBar from "../components/RightSideBar";


const HomePage = () => {
  const [loaded, setLoaded] = useState(false);  

  useEffect(()=>{
    setLoaded(true);
  },[]);
  
  return (
    <div className="flex w-full h-screen justify-center items-center">
      <div className={`grid grid-cols-[1fr_2fr] gap-5 overflow-hidden h-[80vh] backdrop-blur-xl w-[70vw] border-2 border-gray-900  transition-opacity duration-2000 ease-out rounded-2xl ${loaded? "opacity-100" : "opacity-0"}`}>
        <SideBar />
        <ChatContainer />
        {/* <RightSideBar /> */}
      </div>
    </div>
  );
};

export default HomePage;
