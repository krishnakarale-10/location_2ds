import {asyncHandler} from "../utils/AsyncHandler.js";
import { ApiError } from "../utils/ApiErrors.js";
import {ApiResponse} from "../utils/ApiResponse.js";
import {User} from "../models/user.model.js";
import {Order} from "../models/order.model.js"

const createOrder =asyncHandler(async(req,res )=>{
    // get the pick and drop location from the req,body
    //get userID from the req.user._id user object is passed into the  req whenm we haveuse auth.middleware
    //validation
    //creation of the order in the database 
    //if order created send a response order
    //if error send error

    const {pickupLocation, dropoffLocation,fare} = req.body;
    const customerID = req.user?._id;

    if(!pickupLocation || !dropoffLocation || !pickupLocation.coordinates || !dropoffLocation.coordinates || !fare) throw new ApiError(400,"pickup and dropoff location and fare are required");


    const order = await Order.create({
        customer:customerID,
        pickupLocation:{
            type:"Point",
            coordinates:pickupLocation.coordinates,
            address : pickupLocation.address || "unknown address"
        },
        dropLocation:{
            type:"Point",
            coordinates:dropoffLocation.coordinates,
            address : dropoffLocation.address || "unknown address"
        },
        fare,
        status: "PENDING",
        paymentStatus: "PENDING"

    })
    
    if(!order) throw new ApiError(500,"order is not created")

    return res.status(201).json(new ApiResponse(200,order,"order created successfully"))
});

const getOrderID= asyncHandler(async(req,res)=>{
    const {orderID} = req.params;
    if(!orderID) throw new ApiError(400,"order id is required");
    const order =await Order.findById(orderID).populate("Driver"," name vehicleType phone");
    if(!order) throw new ApiError(404,"order not found");
    return res.status(200).json(new ApiResponse(200,order,"order fetched successfully"))
})

export { createOrder, getOrderID};