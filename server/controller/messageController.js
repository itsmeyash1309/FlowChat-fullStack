import Message from "../database/models/Message.js";
import User from "../database/models/User.js";
import mongoose from "mongoose";
import { usersSocket, io } from "../server.js";

// get all users except current user, to display on the sidebar
export const getSidebarUsers = async (req, res) => {
    try {
        const userId = req.user._id;

        const filteredUsers = await User.find({ _id: { $ne: userId } }).select("-password");

        // to store number of unseen msgs of user
        const unseenMessages = await Message.aggregate([
            {
                $match: {
                    receiverId: new mongoose.Types.ObjectId(userId),
                    isSeen: false,
                }
            },
            {
                $group: {
                    _id: "$senderId",
                    count: { $sum: 1 }
                }
            }
        ]);

        const unseenMap = {};
        unseenMessages.forEach((item) => {
            unseenMap[item._id.toString()] = item.count;
        });

        res.json({
            success: true,
            users: filteredUsers,
            unseenMessages: unseenMessages,
            unseenMap: unseenMap,
        });

    } catch (error) {
        console.error("getSidebarUsers error:", error);
        res.status(500).json({
            success: false,
            message: "Error occurred while fetching users or unseen messages: " + error.message
        });
    }
};

export const sendMessage = async (req, res) => {
    try {
        const userId = req.user._id;
        const selectedUserId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(selectedUserId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid receiver user ID"
            });
        }

        const messageTxt = req.body.messageTxt;
        if (!messageTxt || !messageTxt.trim()) {
            return res.status(400).json({
                success: false,
                message: "Message text cannot be empty"
            });
        }

        const newMessage = await Message.create({
            senderId: userId,
            receiverId: selectedUserId,
            text: messageTxt.trim(),
        });

        // emit new message into receivers socket
        const receiversSocketId = usersSocket[selectedUserId];
        if (receiversSocketId) {
            io.to(receiversSocketId).emit("newMessage", newMessage);
        }

        return res.status(200).json({
            success: true,
            newMessage
        });

    } catch (error) {
        console.error("Send message error:", error);
        res.status(500).json({
            success: false,
            message: "Error occurred while sending message: " + error.message
        });
    }
};

export const getAllMessages = async (req, res) => {
    try {
        const selectedUserId = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(selectedUserId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
        }

        const userId = new mongoose.Types.ObjectId(req.user._id);
        const otherUserId = new mongoose.Types.ObjectId(selectedUserId);

        const messages = await Message.find({
            $or: [
                { senderId: userId, receiverId: otherUserId },
                { senderId: otherUserId, receiverId: userId }
            ]
        }).sort({ createdAt: 1 });

        await Message.updateMany(
            { receiverId: userId, senderId: otherUserId, isSeen: false },
            { isSeen: true }
        );

        res.status(200).json({
            success: true,
            messages
        });

    } catch (error) {
        console.error("getAllMessages error:", error);
        res.status(500).json({
            success: false,
            message: "Error occurred while fetching messages: " + error.message
        });
    }
};

export const markAsSeen = async (req, res) => {
    try {
        const messageId = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(messageId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid message ID"
            });
        }

        await Message.findByIdAndUpdate(messageId, { isSeen: true });
        return res.status(200).json({
            success: true
        });
    } catch (error) {
        console.error("markAsSeen error:", error);
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};