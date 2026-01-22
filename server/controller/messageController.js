import Message from "../database/models/Message.js";
import User from "../database/models/User.js";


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
        unseenMessages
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
        const user1Id = req.user._id;
        const user2Id = req.params.id;

        const messageTxt = req.body.messageTxt;

        await Message.create({
            senderId: user1Id,
            receiverId: user2Id,
            text: messageTxt,
            isSeen: false
        });

        return res.status(200).json({
            success:true,
            from: user1Id,
            to: user2Id,
           messageTxt,
        });

    } catch (error) {
        res.status(400).json({
            success:false,
            message: "error occured while sending message"+error.message
        })
    }
}

export const getAllMessages = async (req,res)=>{
    try {
        const user1Id = req.user._id;
        const user2Id = req.params.id;

        const messages = await Message.find({receiverId:user1Id, senderId:user2Id});
        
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