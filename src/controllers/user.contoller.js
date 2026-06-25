import { User } from "../models/user.model.js";
import {asyncHandler} from "../utils/AsyncHandler.js";
import { ApiError } from "../utils/ApiErrors.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import  jwt from "jsonwebtoken";


const registerUser =asyncHandler(async(req,res)=>{
    //collect the data from the request body
    //validate the data
    //check if user exists already
    //create a user 
    // return the response

    //(1) collect the data from the req.body
    const {username,email,fullName,password}=req.body;

    // (2) validation

    if([username,email,fullName,password].some(field=>field?.trim()=="" || field===undefined)) throw new ApiError(400,"All fields are required");

    // (3) check if username or email already exists

    const  existingUser = await User.findOne({$or:[{username},{email}]});
    if(existingUser) throw new ApiError(400,"user already exists");
     // (4) create a user

     const user = await User.create({
        username,
        email,
        fullName,
        password
     })

     if(!user) throw new ApiError(500,"User not created")

     return res.status(201).json(new ApiResponse(201,user,"User created successfully"))
});

const loginUser= asyncHandler(async(req ,res)=>{
    //collect the data from the request body
    //validate the data
    //check if user exists
    //check if password is correct
    //generate access and refresh token
    //return the response
    
    //(1) collect the data from the request body
    const {username,email,password} = req.body;
    
    // (2) validation
    if(!(username || email))  throw new ApiError(400,"username or email is required");
    if(!password) throw new ApiError(400,"password is required"); 
    //(3) check if user is existsor not
    const user = await User.findOne({$or:[{username},{email}]});
    if(!user) throw new ApiError(404,"user not found");

    // (4) check the password
    const isPasswordValid = await user.isPasswordCorrect(password);
    if(!isPasswordValid) throw new ApiError(401,"Invalid credentials");

    // (5) generate refreshToken and accessToken
    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();
    user.refreshToken =refreshToken;

    await user.save({validateBeforeSave:false});

    const options={
    httpOnly:true,
    secure:true
};
     
     //(5) send response and cookies okie

    return res.status(200).cookie("refreshToken",refreshToken,options).cookie("accessToken",accessToken,options).json(new ApiResponse(200,user,"Login successful"));
});

const logoutUser = asyncHandler(async(req,res)=>{
    //find the user take the user item which is in req.user
    //clear the refreshToken from the database
    //clear the cookies
    //return the response

    //(1) find the user take the user item 
    await User.findByIdAndUpdate(req.user._id,{
        $set:{
            refreshToken:null,
        }
    },{
        new:true,
    });
    
const options={
    httpOnly:true,
    secure:true
}
return res.status(200).clearCookie("refreshToken",options).clearCookie("accessToken",options).json(new ApiResponse(200,null,"User logged out successfully"));
});

const refreshAccessToken = asyncHandler(async(req,res)=>{
    //get the refresh token from the cookies or request body
    //verify the refresh token
    //check if the refresh token is used or expired
    //generate new access and refresh token
    //return the response
const incomingrefreshToken=  req.cookies?.refreshToken || req.body.refreshToken;

if(!incomingrefreshToken) throw new ApiError(401,"Unauthorized");
 try {
    
   const decodedToken =  jwt.verify(incomingrefreshToken,process.env.REFRESH_TOKEN_SECRET)
   const user=await User.findById(decodedToken?._id);
   if(!user) throw new ApiError(404,"invalid token");
   
   if(incomingrefreshToken!==user?.refreshToken){
       throw new ApiError(401,"refresh token is used or expired")
   }
   const options={
       httpOnly:true,
       secure:true
   };
   
   const accessToken = user.generateAccessToken();
   const refreshToken = user.generateRefreshToken();
   user.refreshToken =refreshToken;
   await user.save({validateBeforeSave:false});
   return res.status(200).cookie("accessToken",accessToken,options).cookie("refreshToken",refreshToken,options).json(new ApiResponse(200,{user,accessToken},"access token generated successfully"));
 } catch (error) {
    throw new ApiError(500,"something went wrong while generating access token");
 }
});



export {registerUser,loginUser,logoutUser,refreshAccessToken};  