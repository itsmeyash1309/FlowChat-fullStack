import Message from "../database/models/Message.js";
import User from "../database/models/User.js";
import mongoose, { mongo } from "mongoose";
import { usersSocket } from "../server.js";

//get all users except the socket, to display on the sidbar
export const getSidebarUsers = async (req,res)=>{

    try {
    const userId = req.user._id;
    
    const filteredUsers = await User.find({_id: {$ne:userId}}).select("-password");
    
    //to store number of unseen msgs of user
    const unseenMessages = await Message.aggregate([
        {
            $match: {
                receiverId: userId,
                isSeen: false,
            }
        },
        {
            $group: {
                _id: "$senderId",
                count : {$sum: 1}
            }
        }
    ])

    res.json({
        success: true,
        users: filteredUsers,
        unseenMessages: unseenMessages,
    })

    } catch (error) {
        res.status(400).json({
            success:false,
            message: "error occured while fetching users or unseen msgs"+error.message
        })
    }
}

export const sendMessage = async (req,res)=>{
    try {
        //current user
        const userId = req.user._id;
        const selectedUserId = req.params.id;

        const messageTxt = req.body.messageTxt;

        const newMessage = await Message.create({
            senderId: userId,
            receiverId: selectedUserId,
            text: messageTxt,
        });

        //emit new message into receivers socket
        const receiversSocketId = usersSocket[selectedUserId];
        if(receiversSocketId){
            io.to(receiversSocketId).emit("newMessage", newMessage);
        }
        
        return res.status(200).json({
            success:true,
            newMessage
        });

    } catch (error) {
        console.error("Send message error:", error);
        res.status(500).json({
            success:false,
            message: "error occured while sending message"+error.message
        })
    }
}

export const getAllMessages = async (req,res)=>{
    try {
        const userId = new mongoose.Types.ObjectId(req.user._id) ;
        const selectedUserId = new mongoose.Types.ObjectId(req.params.id);

        const messages = await Message.find({
            $or: [
                {senderId:userId, receiverId: selectedUserId},
                {senderId: selectedUserId, receiverId:userId}
            ]
        });

        await Message.updateMany({receiverId:userId, senderId: selectedUserId}, {isSeen:true})
        
        res.status(200).json({
            success:true,
            messages
        })

    } catch (error) {
        res.status(400).json({
            success:false,
            message: "error occured while fetching message"+error.message
        })
    }
}


export const markAsSeen = async(req,res)=>{
    try {
        const MessageId = req.params.id;
       await Message.findByIdAndUpdate(MessageId,{isSeen:true});
       return res.status(200).json({
        success:true
       })
    } catch (error) {
        return res.status(400).json({
            success:false,
            message: error.message,
        })
    }
}