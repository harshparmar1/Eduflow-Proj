import { getAllUsersService, updateUserRoleService, getUserById } from '../services/user.service.js';
import userModel from "../models/user.model.js";
import ErrorHandler from "../utils/ErrorHandler.js";
import { CatchAsyncError } from "../middleware/catchAsyncErrors.js";
import jwt from "jsonwebtoken";
import ejs from "ejs";
import path from "path";
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import sendMail from "../utils/sendMail.js";
import { accessTokenOptions, refreshTokenOptions, sendToken } from "../utils/jwt.js";
import cloudinary from "cloudinary";

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

//register user
export const registrationUser = CatchAsyncError(async(req, res, next) => {
    try {
        const {name, email, password} = req.body;

        const isEmailExist = await userModel.findOne({email});  
        if (isEmailExist) {
            return next(new ErrorHandler("Email already exist", 400))
        };

        const user = {
            name,
            email,
            password,
        };

        const activationToken = createActivationToken(user);
        const activationCode = activationToken.activationCode;
        const data = {user: {name:user.name}, activationCode};
        console.log('data: ', data)

        try {
            await sendMail({
                email: user.email,
                subject: "Activate your account",
                template: "activation-mail.ejs",
                data,
            });

            res.status(201).json({
                success: true,
                message:`Please check your email: ${user.email} to activate your account!`,
                activationToken: activationToken.token, 
            });
        } catch (error) {
            return next(new ErrorHandler(error.message, 400))
        }
    } catch (error) {
        return next(new ErrorHandler(error.message, 400))
    }
});

const createActivationToken = (user) => {
    const activationCode = Math.floor(1000 + Math.random() * 9000).toString();
    console.log('activationCode: ', activationCode)
    
    // Ensure we're using a consistent payload structure
    const payload = {
        user: {
            name: user.name,
            email: user.email,
            password: user.password
        },
        activationCode
    };

    const token = jwt.sign(
        payload,
        process.env.ACTIVATION_SECRET,
        {
            expiresIn: "15m", // Increased time to 15 minutes
        }
    );
    
    return { token, activationCode };
};

//activate user
const activateUser = CatchAsyncError(async(req, res, next) => {
    try {
        const { activation_token, activation_code } = req.body;
        
        console.log("Received token:", activation_token);
        console.log("Received code:", activation_code);

        // Verify the token
        const decoded = jwt.verify(activation_token, process.env.ACTIVATION_SECRET);
        
        console.log("Decoded token:", decoded);

        if (!decoded) {
            return next(new ErrorHandler("Invalid token", 400));
        }

        if (decoded.activationCode !== activation_code) {
            return next(new ErrorHandler("Invalid activation code", 400));
        }

        const { name, email, password } = decoded.user;

        // Check if user already exists
        const existUser = await userModel.findOne({ email });
        if (existUser) {
            return next(new ErrorHandler("Email already exists", 400));
        }

        // Create new user
        const user = await userModel.create({
            name,
            email,
            password,
        });

        res.status(201).json({
            success: true,
            message: "Account activated successfully"
        });
    } catch (error) {
        console.error("Activation error:", error);
        if (error.name === 'JsonWebTokenError') {
            return next(new ErrorHandler("Invalid token", 400));
        }
        if (error.name === 'TokenExpiredError') {
            return next(new ErrorHandler("Activation token has expired", 400));
        }
        return next(new ErrorHandler(error.message, 400));
    }
});

//Login User
const loginUser = CatchAsyncError(async(req, res, next) => {
    try {
        const {email, password} = req.body;

        if(!email || !password){
            return next(new ErrorHandler("Please enter email and password", 400));
        };

        const user = await userModel.findOne({email}).select("+password");

        if(!user){
            return next(new ErrorHandler("Invalid email or password", 400));
        };
        const isPasswordMatch = await user.comparePassword(String(password));
        if(!isPasswordMatch){
            return next(new ErrorHandler("Invalid email or password", 400));
        }
        const refreshToken = jwt.sign({id: user._id}, process.env.REFRESH_TOKEN, {
            expiresIn: "24h"
        });
        
        res.cookie("refresh_token", refreshToken, refreshTokenOptions);

        sendToken(user, 200, res);

    } catch (error) {
        return next(new ErrorHandler(error.message, 400));
    }
});

//logout user
const logoutUser = CatchAsyncError(async(req, res, next) => {
    try {
        res.cookie("access_token", "", {maxAge: 1});
        res.cookie("refresh_token", "", {maxAge: 1});

        res.status(200).json({
            success: true,
            message: "Logged out Successfully",
        });
    } catch (error) {
        return next(new ErrorHandler(error.message, 400));
    }
});

//update access token
const updateAccessToken = CatchAsyncError(async(req, res, next) => {
    try {
        const refresh_token = req.cookies.refresh_token;
        const decoded = jwt.verify(refresh_token, process.env.REFRESH_TOKEN);

        if(!decoded){
            return next(new ErrorHandler("Could not refresh token", 400));
        }

        const user = await userModel.findById(decoded.id);
        if(!user){
            return next(new ErrorHandler('Please login to access this resource!', 400));
        }

        const accessToken = jwt.sign({id: user._id}, process.env.ACCESS_TOKEN, {
            expiresIn: "24h",
        });

        const refreshToken = jwt.sign({id: user._id}, process.env.REFRESH_TOKEN, {
            expiresIn: "24h"
        });

        req.user = user;

        res.cookie("access_token", accessToken, accessTokenOptions);
        res.cookie("refresh_token", refreshToken, refreshTokenOptions);

        res.status(200).json({
            status: "success",
            accessToken,
        })
    } catch (error) {
        return next(new ErrorHandler(error.message, 400));
    }
});

//get user info
const getUserInfo = CatchAsyncError(async(req, res, next) => {
    try {
       const userId = req.user?._id;
       getUserById(userId, res); 
    } catch (error) {
        return next(new ErrorHandler(error.message, 400));
    }
});

//social auth
const socialAuth = CatchAsyncError(async(req, res, next) => {
    try {
        const {email, name, avatar} = req.body;
        const user = await userModel.findOne({email});
        if(!user){
            const newUser = await userModel.create({email, name, avatar});
            sendToken(newUser, 200, res);
        }else{
            sendToken(user, 200, res);
        }
    } catch (error) {
        return next(new ErrorHandler(error.message, 400));
    }
});

//update user info
const updateUserInfo = CatchAsyncError(async(req, res, next) => {
    try {
        const {name, email} = req.body;
        const userId = req.user?._id;
        const user = await userModel.findById(userId);

        if(email && user){
            const isEmailExist = await userModel.findOne({email});
            if(isEmailExist && isEmailExist._id.toString() !== userId.toString()){
                return next(new ErrorHandler("Email already exist", 400));
            }
            user.email = email;
        }

        if(name && user){
            user.name = name;
        }

        await user?.save();

        res.status(201).json({
            success: true,
            user,
        })
    } catch (error) {
        return next(new ErrorHandler(error.message, 400));
    }
});

//update user password
const updatePassword = CatchAsyncError(async(req, res, next) => {
    try {
        const {oldPassword, newPassword} = req.body;

        if(!oldPassword || !newPassword){
            return next(new ErrorHandler("Please enter old and new password", 400));
        }

        const user = await userModel.findById(req.user?._id).select("+password");

        if(user?.password === undefined){
            return next(new ErrorHandler("Invalid user", 400));
        }

        const isPasswordMatch = await user?.comparePassword(oldPassword);

        if(!isPasswordMatch){
            return next(new ErrorHandler("Invalid old password", 400));
        }

        user.password = newPassword;

        await user.save();

        res.status(201).json({
            success: true,
            user,
        });
        
    } catch (error) {
        return next(new ErrorHandler(error.message, 400));
    }
});

//update profile picture
const updateProfilePicture = CatchAsyncError(async(req, res, next) => {
    try {
        const {avatar} = req.body;

        const userId = req.user?._id;

        const user = await userModel.findById(userId);

        if(avatar && user){
            // if user have one avatar then call this if
            if(user?.avatar?.public_id){
                //first delete the old image
                await cloudinary.v2.uploader.destroy(user?.avatar?.public_id);

                const myCloud = await cloudinary.v2.uploader.upload(avatar, {
                    folder: "avatars",
                    width: 150,
                });
                user.avatar = {
                    public_id: myCloud.public_id,
                    url: myCloud.secure_url,
                }
            }else{
                const myCloud = await cloudinary.v2.uploader.upload(avatar, {
                    folder: "avatars",
                    width: 150,
                });
                user.avatar = {
                    public_id: myCloud.public_id,
                    url: myCloud.secure_url,
                }
            }
        }

        await user?.save();

        res.status(200).json({
            success: true,
            user,
        })
       
    } catch (error) {
        return next(new ErrorHandler(error.message, 400));
    }
});

//get all users --- only for admin
const getAllUsers = CatchAsyncError(async(req, res, next) => {
    try {
        getAllUsersService(res);
    } catch (error) {
        return next(new ErrorHandler(error.message, 400));
    }
});

//update user role ---only for admin
const updateUserRole = CatchAsyncError(async(req, res, next) => {
    try {
        const {id, role} = req.body;
        updateUserRoleService(res, id, role);
    } catch (error) {
        return next(new ErrorHandler(error.message, 400));
    }
});

//Delete user --- only for admin
const deleteUser = CatchAsyncError(async(req, res, next) => {
    try {
        const {id} = req.body;

        const user = await userModel.findById(id);

        if(!user){
            return next(new ErrorHandler("User not found", 404));
        }

        await user.deleteOne({id});

        res.status(200).json({
            success: true,
            message: "User Deleted Successfully"
        });
    } catch (error) {
        return next(new ErrorHandler(error.message, 400));
    }
});

// Export all functions
export {
    activateUser,
    loginUser,
    logoutUser,
    updateAccessToken,
    getUserInfo,
    socialAuth,
    updateUserInfo,
    updatePassword,
    updateProfilePicture,
    getAllUsers,
    updateUserRole,
    deleteUser
};