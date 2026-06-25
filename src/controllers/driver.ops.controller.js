import { Driver } from "../models/driver.model.js";
import { Order } from "../models/order.model.js";
import { ApiError } from "../utils/ApiErrors.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/AsyncHandler.js";

const updateLocationOfDriver = asyncHandler(async(req ,res)=>{
    //collect the lan and log from the body of req
    //validate if lan and long is present or not
    //update location coordinate in the database
    //response will be send 

    const {lat,long} = req.body;
    
    if(!lat || !long) throw new ApiError(400, "latitude or longitude is not present");

 const driver = await Driver.findByIdAndUpdate(
    req.driver?._id,
    {
      location: {
        type: "Point",
        coordinates: [parseFloat(long), parseFloat(lat)],
      },
      status: "ONLINE", // Automatically go ONLINE
    },
    { new: true }
  ).select("-password -refreshToken");

    if(!driver) throw new ApiError(500,"something went wrong while updating location");
    return res.status(200).json(new ApiResponse(200,driver,"location updated successfully"));
});

const acceptOrder =asyncHandler(async (req,res)=>{
    //collect the order if from the body
    //driverId will be collected from the cookies jwt token
    //validate if order id present ot not 
    //validate if driver is present or not
    //check if order is already taken or not check status check 
    // update the order driver assingment to that order and change the status of the order
    //update the status of the driver to busy
     
    const {OrderId} =req.body;
    if(!OrderId) throw new ApiError(400,"order does not exist");

    const driverId= req.driver?._id;
    if(!driverId) throw new ApiError(400,"driver does not exist");


    const order =await Order.findById(OrderId).select("-password -refreshToken")

    if (order.status !== "PENDING") {
    throw new ApiError(400, "This ride has already been accepted.");
}
    order.driver=driverId;
    order.status="ACCEPTED";
   await order.save({validateBeforeSave:false});

   await order.populate([
    { path: "customer", select: "fullName email" },
    { path: "driver", select: "name email" }
]);

    const driver =await Driver.findByIdAndUpdate(driverId,{
        $set:{
            status:"BUSY"
        }
    },{new:true}).select("-password -refreshToken");

    return res.status(200).json(new ApiResponse(200,order,"order accepted successfully"));


});

const updateRideStatus= asyncHandler(async(req,res)=>{
    //collect orederId and status 
    // check first that status is not other than on_my way and completed 
    // update the status of the ride 
    // if status is completed then update the status of the driver to online 
    // send the response 
    const {orderId,status}=req.body;
    if(!orderId || !status) throw new ApiError(400,"orderId or status is not present");
    if(![ "ON_WAY","COMPLETED"].includes(status)) throw new ApiError(400,"invalid status");
    const order = await Order.findByIdAndUpdate(orderId,{$set:{status}},{new:true}).select("-password -refreshToken");
    if(!order) throw new ApiError(500,"something went wrong while updating status");
    if(status==="COMPLETED"){
        const driver =await Driver.findByIdAndUpdate(req.driver?._id,{$set:{status:"ONLINE"}},{new:true}).select("-password -refreshToken");
        if(!driver) throw new ApiError(500,"something went wrong while updating status");
    }
    return res.status(200).json(new ApiResponse(200,order,"status updated successfully"));


});

const getNearbyDrivers = asyncHandler(async(req,res)=>{
    const {lat,long,radius} = req.query;
    if(!lat || !long) throw new ApiError(400,"latitude or longitude is not present");
    const driver = await Driver.find({
        status:"ONLINE",
        location:{
            $near:{
                $geometry:{
                    type:"Point",
                    coordinates:[parseFloat(long),parseFloat(lat)]
                },
                $maxDistance: parseInt(radius) || 5000,
            }
        }
    }).select("name phone vehicleType location");
    return res.status(200).json(new ApiResponse(200,driver,"nearby drivers fetched successfully"));
});
const getPendingOrder = asyncHandler(async(req,res)=>{
    const {lat,long,range} = req.query;
    if(!lat || !long) throw new ApiError(400,"latitude or longitude is not present");
    const order = await Order.find({
        status:"PENDING",
        pickupLocation:{
            $near:{
                $geometry:{
                    type:"Point",
                    coordinates:[parseFloat(long),parseFloat(lat)]
                },
                $maxDistance: parseInt(range) || 5000,
            }
        }
    }).populate("customer","fullName email");
    return res.status(200).json(new ApiResponse(200,order,"pending orders fetched successfully"));

});
const getDriverProfile = asyncHandler(async(req, res) => {
    const driverId = req.driver?._id;
    
    if (!driverId) throw new ApiError(400, "driver not found");
    
    const driver = await Driver.findById(driverId).select("-password -refreshToken");
    
    if (!driver) throw new ApiError(404, "driver not found");
    
    return res.status(200).json(new ApiResponse(200, driver, "driver profile fetched successfully"));
});

export {updateLocationOfDriver,acceptOrder,updateRideStatus,getPendingOrder,getDriverProfile,getNearbyDrivers};