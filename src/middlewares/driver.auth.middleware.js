import { Driver } from "../models/driver.model.js";
import { ApiError } from "../utils/ApiErrors.js";
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();


export const verifyDriverJWT= async(req,res,next)=>{
  try {
    const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ","");
    
    if(!token || typeof token !== "string") {
        throw new ApiError(401, "unauthorized request");
    }
    
    const decodedInformation = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
  
    const driver = await Driver.findById(decodedInformation._id).select('-password -refreshToken');
    if(!driver) throw new ApiError(401,"Invalid access");
  
    req.driver=driver;
    next();
  } catch (error) {
    throw new ApiError(401, error?.message || "Invalid access");
  }
}