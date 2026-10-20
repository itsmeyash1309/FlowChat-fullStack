import React, { createContext, useState, useContext, useEffect, useCallback } from "react";
import { AuthContext } from "./AuthContext";
import toast from "react-hot-toast";

export const ChatContext = createContext(null);

const ChatContextProvider = ({ children }) => {
    const [selectedUser, setSelectedUser] = useState(null);
    const [messages, setMessages] = useState([]);
    const [unseenMessages, setUnseenMessages] = useState({});
    const [users, setUsers] = useState([]);

    const { socket, axios } = useContext(AuthContext);

    // to get all sidebar users
    const getUsers = useCallback(async () => {
        try {
            const { data } = await axios.get("/api/chat/users");
            if (!data.success) {
                toast.error(data.message || "Failed to load users");
                return;
            }
            setUsers(data.users || []);

            const unseenMap = {};
            if (data.unseenMap) {
                Object.assign(unseenMap, data.unseenMap);
            } else if (Array.isArray(data.unseenMessages)) {
                data.unseenMessages.forEach((item) => {
                    unseenMap[item._id] = item.count;
                });
            }
            setUnseenMessages(unseenMap);
        } catch (error) {
            console.error("Error fetching users:", error);
            const msg = error.response?.data?.message || error.message || "Error fetching users";
            toast.error(msg);
        }
    }, [axios]);

    // to get messages for selected user
    const getMessages = useCallback(async (userIdToFetch) => {
        const targetId = userIdToFetch || selectedUser?._id;
        if (!targetId) return;

        try {
            const { data } = await axios.get(`/api/chat/get/${targetId}`);
            if (!data.success) {
                toast.error(data.message || "Failed to fetch messages");
                return;
            }
            setMessages(data.messages || []);

            // clear unseen messages for this user
            setUnseenMessages((prev) => ({
                ...prev,
                [targetId]: 0,
            }));
        } catch (error) {
            console.error("Error fetching messages:", error);
            const msg = error.response?.data?.message || error.message || "Error fetching messages";
            toast.error(msg);
        }
    }, [axios, selectedUser]);

    // to send message to selected user
    const sendMessage = async (message) => {
        if (!selectedUser || !message || !message.trim()) return;

        try {
            const { data } = await axios.post(
                `/api/chat/send/${selectedUser._id}`,
                { messageTxt: message.trim() }
            );
            if (!data.success) {
                toast.error(data.message || "Failed to send message");
                return;
            }
            setMessages((prevMessages) => [...prevMessages, data.newMessage]);
        } catch (error) {
            console.error("Error sending message:", error);
            const msg = error.response?.data?.message || error.message || "Failed to send message";
            toast.error(msg);
        }
    };

    // select user and fetch their messages
    const handleSelectUser = (user) => {
        setSelectedUser(user);
        if (user?._id) {
            getMessages(user._id);
        }
    };

    useEffect(() => {
        if (!socket) return;

        const handleNewMessage = (newMessage) => {
            if (selectedUser && String(newMessage.senderId) === String(selectedUser._id)) {
                newMessage.isSeen = true;
                setMessages((prevMessages) => [...prevMessages, newMessage]);
                axios.put(`/api/chat/mark/${newMessage._id}`).catch(console.error);
            } else {
                setUnseenMessages((prev) => ({
                    ...prev,
                    [newMessage.senderId]: ((prev && prev[newMessage.senderId]) || 0) + 1,
                }));
            }
        };

        socket.on("newMessage", handleNewMessage);

        return () => {
            socket.off("newMessage", handleNewMessage);
        };
    }, [socket, selectedUser, axios]);

    const value = {
        selectedUser,
        setSelectedUser: handleSelectUser,
        getUsers,
        getMessages,
        sendMessage,
        messages,
        users,
        unseenMessages,
        setUnseenMessages,
    };

    return (
        <ChatContext.Provider value={value}>
            {children}
        </ChatContext.Provider>
    );
};

export default ChatContextProvider;