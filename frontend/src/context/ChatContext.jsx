import React, { createContext, useState } from 'react'
import { userDummyData } from '../assets/Myassets';
import { useContext } from 'react';
import { AuthContext } from './AuthContext';
import toast from 'react-hot-toast';
import { useEffect } from 'react';

export const ChatContext = createContext(null);


const ChatContextProvider = ({children}) => {
    const [selectedUser, setSelectedUser] = useState(null);
    const [messages, setMessages] = useState([]);
    const [unseenMessages, setUnseenMessages] = useState([]);
    const [users, setUsers] = useState([]);

    const {socket, axios} = useContext(AuthContext);

    //to get all sidebar users
    const getUsers = async ()=>{
      try {
        const { data } = await axios.get("/api/chat/users"); //{success, users, unseenMessages}
        if (!data.success) {
          toast.error("Internal Server Error");
        }
        setUsers(data.users);
        setUnseenMessages(data.unseenMessages);
      } catch (error) {
        console.log(error);
        toast.error(error.message);
      }
    }

    //to get messages for selected user
    const getMessages = async()=>{
      try {
      
       const { data } = await axios.get(`/api/chat/get/${selectedUser._id}`); //{sucess,messages} //userId === selectedUser._id
       if(!data.success){
        toast.error("Internal Server Error");
       }
       setMessages(data.messages);

      } catch (error) {
        console.log(error);
        toast.error(error.message);
      }
    }

    //to send message to selected user
    const sendMessage = async(message)=>{
      try {
        if(!selectedUser) return;
        const { data } = await axios.post(
          `/api/chat/send/${selectedUser._id}`,
          {messageTxt : message},
        ); //{success, newMessage}
        if (!data.success) {
          toast.error("Internal Server Error");
          return;
        }
        setMessages((prevMessages) => [...prevMessages, data.newMessage]);
      } catch (error) {
        console.log(error);
        toast.error(error.message);
      }
      
    }

    const subscribeToMessages = ()=>{
      if(!socket) return;
      socket.on("newMessage",(newMessage)=>{
        if(selectedUser && newMessage.senderId===selectedUser._id){
          newMessage.seen = true;
          setMessages((prevMessages)=>[...prevMessages, newMessage]);
          axios.put(`/api/chat/mark/${newMessage._id}`)
        }
        else{
          setUnseenMessages((prevUnseenMessages)=>({
          ...prevUnseenMessages,
          [newMessage.senderId] : prevUnseenMessages[newMessage.senderId]? prevUnseenMessages[newMessage.senderId]+1 :1
        }));
        }
      })
    }

    const unsubscribeToMessages = ()=>{
        if(socket) socket.off("newMessage");
    }

    useEffect(()=>{
      subscribeToMessages();
      return ()=>unsubscribeToMessages();
    },[socket, selectedUser]);

    const value ={
      selectedUser,
      setSelectedUser,
      getUsers,
      getMessages,
      sendMessage,
      messages,
      users,
      unseenMessages,
      setUnseenMessages,

    }
  return (
    <ChatContext.Provider value={value}>
        {children}
    </ChatContext.Provider>
  )
}

export default ChatContextProvider;