import { createContext } from "react";
import axios from 'axios';
import { useState } from "react";
import { useEffect } from "react";
import {io} from 'socket.io-client';
import toast from "react-hot-toast";

export const AuthContext = createContext();

export const AuthContextProvider =  ({children})=>{
    const backendURL = import.meta.env.VITE_BACKEND_URL;
    axios.defaults.baseURL = backendURL;
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [authUser, setAuthUser] = useState(null);
    const [onlineUsers, setOnlineUsers] = useState([]);
    const [socket, setSocket] = useState(null);

    //to handle user login 
    const login = async (state, credentials)=>{
        try {
            console.log(state);
            const {data} = await axios.post(`/api/auth/${state}`, credentials); //{success, message, token,user}
            if(!data.success){
                toast.error(data.message);
                return;
            }
            setAuthUser(data.user);
            connectSocket(data.user);
            axios.defaults.headers.common["authorization"] = `Bearer ${data.token}`;
            setToken(data.token);
            localStorage.setItem("token", data.token);
            toast.success(data.message);
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    }

    //to handle user logout
    const logOut = async()=>{
        localStorage.removeItem("token");
        delete axios.defaults.headers.common["authorization"];
        setAuthUser(null);
        setToken(null);
        setOnlineUsers([]);
        toast.success("Logged Out Succesfully");
        socket.disconnect();
        }

     //check if user is authenticated 
    const checkAuth = async ()=>{
        try {
           const {data} = await axios.get("/api/auth/check");
            if (data.success) {
              setAuthUser(data.user); //res.user is the entire mongodb data of user without the password
              connectSocket(data.user);
            } 
        } catch (error) {
            console.log("Error occurred in authentication");
            toast.error("Something went wrong");
        }
    }


    useEffect(()=>{
        if(token){
            axios.defaults.headers.common["authorization"] = `Bearer ${token}`;
        }
        checkAuth();
    },[])

    //connect socket connection 
    const connectSocket = async (userData)=>{
        if(!userData || socket?.connected) return;

        const newSocket = io(backendURL, {
            query : {
                userId : userData._id,
            }
        });

        newSocket.on("connect", ()=>{
            console.log("Client Side User Connected", newSocket.id);
        });
        setSocket(newSocket);
         newSocket.on('getOnlineUsers',(userIds)=>{
            setOnlineUsers(userIds);
        })
    }

    // //get online users 
    // const response = await axios.get('/api/chat/getUsers');
    // if(response.success){
    //     setOnlineUsers(response.users);
    // }
    

  

    const value = {
        axios,
        authUser,
        onlineUsers,
        socket,
        login,
        logOut,

    }


    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}