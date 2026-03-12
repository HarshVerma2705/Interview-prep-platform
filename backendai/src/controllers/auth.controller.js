const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const tokenBlackListModel =require("../models/blacklist.model")

/**
 * @route POST /api/auth/register
 * @desc Register a new user ,expect username, email, password
 * @access Public
 */
const registerUserController = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        if(!username||!email||!password){
            return res.status(400).json({
                success:false,
                message:"All fields are required"
             });
        }
        const isUserAlreadyExists = await userModel.findOne({
            $or:[{username},{email}]
        });

        if(isUserAlreadyExists){
            return res.status(400).json({
                success:false,
                message:"User already exists"
             });
        }

        const hash =await bcrypt.hash(password,10);

        const user = await userModel.create({
            username,
            email,
            password:hash
        });

        const token = jwt.sign({ id: user._id ,username:user.username }, 
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.cookie("token", token, { httpOnly: true, sameSite: "lax" });

        return res.status(201).json({
            success:true,
            message:"User registered successfully",
            user:{
                id:user._id,
                username:user.username,
                email:user.email
            }
        });  
    } 
    
    catch (error) {
        res.status(500).json({ error: error.message });
    }
}

/**
 * @route POST /api/auth/login
 * @desc Login a user ,expect email, password
 * @access Public
 */

const loginUserController = async (req, res) => {
    try {
        const { email, password } = req.body;
        if(!email||!password){
            return res.status(400).json({
                success:false,
                message:"All fields are required"
             });
        }
        const user = await userModel.findOne({ email });
        if(!user){
            return res.status(400).json({
                success:false,
                message:"User not found"
             });
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid){
            return res.status(400).json({
                success:false,
                message:"Invalid password"
             });
        }
        const token = jwt.sign({ id: user._id ,username:user.username }, 
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );
        res.cookie("token", token, { httpOnly: true, sameSite: "lax" });
        return res.status(200).json({
            success:true,
            message:"User logged in successfully",
            user:{
                id:user._id,
                username:user.username,
                email:user.email
            }
        });  
    } 
    
    catch (error) {
        res.status(500).json({ error: error.message });
    }
}

/**
 * @route GET /api/auth/logout
 * @desc Logout a user ,expect token, blacklist token
 * @access Public
 */
async function logoutUserController(req,res){
    const token = req.cookies.token || req.headers.authorization.split(" ")[1];
    if(!token){
        return res.status(401).json({ message: "user logged out already" });
    }
    await tokenBlackListModel.create({
        token:token
    })
    res.clearCookie("token")

    return res.status(200).json({ message: "Logout successful" });
}

/**
 * @route GET /api/auth/get-me
 * @desc Get current user details
 * @access Private
 */
async function getMeController(req,res){
    const user = await userModel.findById(req.user.id);
    return res.status(200).json({
        success:true,
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    });
}

module.exports = { 
    registerUserController,
    loginUserController ,
    logoutUserController,
    getMeController 
};
