import {Driver} from "../models/driver.model.js"
import {asyncHandler} from "../utils/AsyncHandler.js";
import { ApiError } from "../utils/ApiErrors.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import  jwt from "jsonwebtoken";

const registerDriver =asyncHandler(async(req,res)=>{
    //collect the data from the request body
    //validate the data
    //check if user exists already
    //create a user 
    // return the response

    //(1) collect the data from the req.body
    const {name,email,phone,vehicleType,password}=req.body;

    // (2) validation

    if([name,email,phone,vehicleType,password].some(field=>field?.trim()=="" || field===undefined)) throw new ApiError(400,"All fields are required");

    // (3)  phone or email already exists

    const  existingDriver = await Driver.findOne({$or:[{phone},{email}]});
    if(existingDriver) throw new ApiError(400,"driver already exists");
     // (4) create a driver

     const driver = await Driver.create({
        name,
        email,
        phone,
        vehicleType,
        password
     })

     if(!driver) throw new ApiError(500,"driver not created")

     return res.status(201).json(new ApiResponse(201,driver,"driver created successfully"))
});

const loginDriver= asyncHandler(async(req ,res)=>{
    //collect the data from the request body
    //validate the data
    //check if driver exists
    //check if password is correct
    //generate access and refresh token
    //return the response
    
    //(1) collect the data from the request body
    const {phone,email,password} = req.body;
    
    // (2) validation
    if(!(phone || email))  throw new ApiError(400,"phone or email is required");
    if(!password) throw new ApiError(400,"password is required"); 
    //(3) check if driver is exists or not
    const driver = await Driver.findOne({$or:[{phone},{email}]});
    if(!driver) throw new ApiError(404,"driver not found");

    // (4) check the password is correct or not
    const isPasswordValid = await driver.isPasswordCorrect(password);
    if(!isPasswordValid) throw new ApiError(401,"Invalid credentials");

    // (5) generate refreshToken and accessToken
    const accessToken = driver.generateAccessToken();
    const refreshToken = driver.generateRefreshToken();
    driver.refreshToken =refreshToken;

    await driver.save({validateBeforeSave:false});

    const options={
    httpOnly:true,
    secure:false
};
     
     //(5) send response and cookies okie

    return res.status(200).cookie("refreshToken",refreshToken,options).cookie("accessToken",accessToken,options).json(new ApiResponse(200,driver,"Login successful"));
});

const logoutDriver = asyncHandler(async(req,res)=>{
    //find the user take the user item which is in req.user
    //clear the refreshToken from the database
    //clear the cookies
    //return the response

    //(1) find the user take the user item 
    await Driver.findByIdAndUpdate(req.driver._id,{
        $set:{
            refreshToken:null,
        }
    },{
        new:true,
    });
    
const options={
    httpOnly:true,
    secure:false
}
return res.status(200).clearCookie("refreshToken",options).clearCookie("accessToken",options).json(new ApiResponse(200,null,"User logged out successfully"));
});

const refreshAccessTokenOfDriver = asyncHandler(async(req,res)=>{
    //get the refresh token from the cookies or request body
    //verify the refresh token
    //check if the refresh token is used or expired
    //generate new access and refresh token
    //return the response
const incomingrefreshToken=  req.body.refreshToken;

if(!incomingrefreshToken) throw new ApiError(401,"Unauthorized");
 try {
    
   const decodedToken =  jwt.verify(incomingrefreshToken,process.env.REFRESH_TOKEN_SECRET)
   const driver=await Driver.findById(decodedToken?._id);
   if(!driver) throw new ApiError(404,"invalid token");
   
   if(incomingrefreshToken!==driver?.refreshToken){
       throw new ApiError(401,"refresh token is used or expired")
   }
   const options={
       httpOnly:true,
       secure:false
   };
   
   const accessToken = driver.generateAccessToken();
   const refreshToken = driver.generateRefreshToken();
   driver.refreshToken =refreshToken;
   await driver.save({validateBeforeSave:false});
   return res.status(200).cookie("accessToken",accessToken,options).cookie("refreshToken",refreshToken,options).json(new ApiResponse(200,{driver,accessToken},"access token generated successfully"));
 } catch (error) {
    throw new ApiError(500,"something went wrong while generating access token");
 }
});

export {registerDriver,loginDriver,logoutDriver,refreshAccessTokenOfDriver};