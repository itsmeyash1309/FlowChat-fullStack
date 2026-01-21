import React, { useContext, useState } from "react";
import assets from "../../assets/Myassets";
import UserPlate from "./UserPlate";
import { userDummyData } from "../../assets/Myassets";
import { ChatContext } from "../../context/context";

const SideBar = () => {
  const [input, setInput] = useState(null);
  const {setSelectedUser} = useContext(ChatContext);

  const handleInput = (e) => {
    setInput(e.target.value);
  };
  
  return (
    <>
      <div id="root-container" className="flex flex-col gap-2">
        <div className="h-15 w-full">
          <div
            id="sidebar-name"
            className="w-full h-full flex justify-center items-center"
          >
            <h2 className="inline-block font-bold text-2xl">Flow</h2>
            <h2 className="inline-block font-bold text-2xl">Chat</h2>
          </div>
        </div>

        <div id="sidebar-search" className="flex justify-center items-center">
          <input
            onChange={handleInput}
            placeholder="Search here.."
            className="backdrop-blur-2xl outline-none border border-gray-700 w-[90%] rounded-2xl p-1 pl-5"
          />
        </div>
           
        <div id="userList">
          {
            
            userDummyData.map((userData)=>(
               
                <div key={userData._id} onClick={()=>setSelectedUser(userData)}>
                 <UserPlate
                   avatar_img={userData.profilePic}
                   username={userData.fullName}
                 />
               </div>
               
            ))
          }
        </div>
      </div>
    </>
  );
};

export default SideBar;
