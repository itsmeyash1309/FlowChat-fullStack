import Message from "../database/models/Message";
import User from "../database/models/User";


//get all users except the socket, to display on the sidbar
export const getSidebarUsers = async (req,res)=>{
    
    try {
    const userId = req.user._id;
    const filteredUsers = User.find({_id: {$ne:userId}}).select("-password");
    
    //to store number of unseen msgs of user
    const unseenMessages = {};

    const promises = filteredUsers.map(async (user)=>{
        const unseenFilteredMessages = await Message.find({receiverId:userId, senderId:user._id, seen:false})
        if(unseenFilteredMessages.length>0){
            unseenMessages[user._id] = unseenFilteredMessages.length;
        }
    })

    await Promise.all(promises);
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

