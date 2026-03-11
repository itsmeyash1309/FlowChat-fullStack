import React from 'react'

function MessageTile({message}) {
    const createdAt = message.createdAt.split("T")[1].slice(0,5);
    return (
      
        <div className="w-fit max-w-[50%] bg-blue-900 p-2 rounded-lg m-2">
          <p>{message.text}</p>
          <p className='text-xs' id="text-gray">{createdAt}</p>
        </div>
      
    );
}

export default MessageTile