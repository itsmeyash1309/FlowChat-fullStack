import React, { createContext, useState } from 'react'
import { userDummyData } from '../assets/Myassets';

export const ChatContext = createContext(null);


const ChatContextProvider = ({children}) => {
    
    const [selectedUser, setSelectedUser] = useState(null);
  return (
    <ChatContext.Provider value={{selectedUser,setSelectedUser}}>
        {children}
    </ChatContext.Provider>
  )
}

export default ChatContextProvider;