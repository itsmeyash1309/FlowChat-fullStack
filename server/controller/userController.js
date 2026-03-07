import User from "../database/models/User.js";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';


export const signUp = async (req,res)=>{
    try {
        const {fullName, email, password} = req.body;
        
        //checking if this user already exists
        const user = await User.findOne({email});
        if(user){
          return res.status(400).json({
            success: false,
            message: "User already exists, please login!"
          })
        }

        //hashing the password 
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);

        const newUser = await User.create({
            fullName,
            email,
            password: hashedPassword
        })

        //generate token
        const token = jwt.sign({userId: newUser._id},process.env.JWT_SECRET_KEY,{expiresIn:"1d"});

        return res.status(201).json({
            success: true,
            message: "user registered successfully",
            token
        }
           
        )
    } catch (error) {
        return res.status(400).json({

            success: false,
            message: "Error registering the user"
        })
            
        }
    }


export const login = async (req,res)=>{
    try {
        
        const {email, password} = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }
        //check if user exists

        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({
                success:false,
                message: "User Does'nt exist, please Signup"
            })
        }

        //check if password is correct 
        const isPasswordMatch = await bcrypt.compare(password,user.password);

        if(!isPasswordMatch){
            return res.status(400).json({
                success: false,
                message: 'Invalid Credentials'
            })
        }

        //generate token
        const token = jwt.sign({userId: user._id},process.env.JWT_SECRET_KEY,{expiresIn: "1d"});

        return res.status(202).json({
            success: true,
            message: "Successfully logged in",
            token,
            user
        })


    } catch (error) {
        return res.status(400).json({

            success: false,
            message: "Error logging in the user"
        })
    }
}

export const checkAuth = async (req,res)=>{
    res.json({
        success: true,
        user: req.user,
    })
}