import React from "react";
import assets from "../../assets/Myassets";

const UserPlate = ({ avatar_img, username }) => {
  return (
    <>
      <div className="flex mt-2 mb-4 w-full hover:bg-neutral-900 rounded-3xl p-1 transition-colors duration-400">
        <div id="avatar" className="h-10 w-10 ml-2">
          <img src={avatar_img} className="bg-contain rounded-full"></img>
        </div>
        <div id="name" className="flex items-center flex-1 ml-2">
          <p className="">{username}</p>
        </div>
        <div id="unseen-msgs-count"></div>
      </div>
    </>
  );
};

export default UserPlate;
