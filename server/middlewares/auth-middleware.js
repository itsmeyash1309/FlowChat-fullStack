import jwt from "jsonwebtoken";
import User from "../database/models/User.js";

export const isAuthorised = async (req,res,next)=>{
   try {
    const authHeader = req.headers.authorization;

    if(!authHeader){
        return res.status(401).json({
            success: false,
            message: "User not Authorized"
        })
    }

    const token = authHeader.split(" ")[1];

    //verify the token 
    const decodedToken = jwt.verify(token,process.env.JWT_SECRET_KEY);

    //get the user from database
    const user = await User.findById(decodedToken.userId).select("-password");

    if(!user){
        return res.status(402).json({
            success:false,
            message: "User doesnt exist"
        })
    }

    req.user = user;
    next();
   } catch (error) {
    
    return res.status(400).json({
        success:false,
        message: error.message
    })
   } 
   
   
   
   
}