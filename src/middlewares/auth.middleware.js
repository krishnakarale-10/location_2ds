import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiErrors.js";
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();


export const verifyJWT= async(req,res,next)=>{
  try {
      const token =req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ","");
    if(!token) throw new ApiError(401,"unauthorized requet");
    
    const decodedInformation = jwt.verify(token,process.env.ACCESS_TOKEN_SECRET);
  
    const user=await User.findById(decodedInformation._id).select('-password -refreshToken');
      if(!user) throw new ApiError(401,"Invalid access");
  
      req.user=user;
      next();
  } catch (error) {
    throw new ApiError(401,error?.message || "Invalid access");
  
  }
}