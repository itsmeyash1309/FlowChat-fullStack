import { createContext, useState, useEffect, useCallback } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import toast from "react-hot-toast";

const backendURL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";
axios.defaults.baseURL = backendURL;

export const AuthContext = createContext(null);

export const AuthContextProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [authUser, setAuthUser] = useState(null);
    const [onlineUsers, setOnlineUsers] = useState([]);
    const [socket, setSocket] = useState(null);
    const [isCheckingAuth, setIsCheckingAuth] = useState(true);

    // connect socket connection
    const connectSocket = useCallback((userData) => {
        if (!userData || !userData._id) return;

        setSocket((prevSocket) => {
            if (prevSocket?.connected) return prevSocket;
            if (prevSocket) prevSocket.disconnect();

            const newSocket = io(backendURL, {
                query: {
                    userId: userData._id,
                },
            });

            newSocket.on("connect", () => {
                console.log("Client Side User Connected", newSocket.id);
            });

            newSocket.on("getOnlineUsers", (userIds) => {
                setOnlineUsers(userIds || []);
            });

            return newSocket;
        });
    }, []);

    // to handle user login / signup
    const login = async (state, credentials) => {
        try {
            const endpoint = state.toLowerCase() === "signup" ? "signup" : "login";
            const { data } = await axios.post(`/api/auth/${endpoint}`, credentials);
            if (!data.success) {
                toast.error(data.message || "Authentication failed");
                return;
            }
            setAuthUser(data.user);
            axios.defaults.headers.common["authorization"] = `Bearer ${data.token}`;
            setToken(data.token);
            localStorage.setItem("token", data.token);
            connectSocket(data.user);
            toast.success(data.message || "Success");
        } catch (error) {
            console.error("Auth error:", error);
            const msg = error.response?.data?.message || error.message || "Something went wrong";
            toast.error(msg);
        }
    };

    // to handle user logout
    const logOut = async () => {
        localStorage.removeItem("token");
        delete axios.defaults.headers.common["authorization"];
        setAuthUser(null);
        setToken(null);
        setOnlineUsers([]);
        if (socket) {
            socket.disconnect();
            setSocket(null);
        }
        toast.success("Logged Out Successfully");
    };

    // check if user is authenticated
    const checkAuth = useCallback(async () => {
        const storedToken = localStorage.getItem("token");
        if (!storedToken) {
            setIsCheckingAuth(false);
            return;
        }

        try {
            axios.defaults.headers.common["authorization"] = `Bearer ${storedToken}`;
            const { data } = await axios.get("/api/auth/check");
            if (data.success && data.user) {
                setAuthUser(data.user);
                connectSocket(data.user);
            } else {
                localStorage.removeItem("token");
                delete axios.defaults.headers.common["authorization"];
                setToken(null);
                setAuthUser(null);
            }
        } catch (error) {
            console.log("Error occurred in authentication:", error?.response?.data || error.message);
            localStorage.removeItem("token");
            delete axios.defaults.headers.common["authorization"];
            setToken(null);
            setAuthUser(null);
        } finally {
            setIsCheckingAuth(false);
        }
    }, [connectSocket]);

    useEffect(() => {
        checkAuth();
    }, [checkAuth]);

    const value = {
        axios,
        token,
        authUser,
        onlineUsers,
        socket,
        login,
        logOut,
        isCheckingAuth,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};