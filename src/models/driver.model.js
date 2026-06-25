import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const driverSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        index:true

    },
    phone:{
        type:String,
        unique:true,
        required:true,
        index:true
    },
    vehicleType:{
        type:String,
        enum:["bike", "scooter", "car", "van"],
        required:true
    },
    refreshToken:{
       type:String,
    },
    password:{
     type:String,
     required:true  
    },
    status:{
        type:String,
        enum:["ONLINE","OFFLINE","BUSY"],
        default:"OFFLINE"
    },
    location:{
        type:{
          type:String,
          enum:["Point"],
          default:"Point"
        },
        coordinates:{
          type:[Number],
          index:"2dsphere",
          default: [0, 0]
        }
    }

},{timestamps:true});

driverSchema.pre("save",async function(){
    if(!this.isModified("password")) return ;
    try {
       this.password=await bcrypt.hash(this.password,10);
    } catch (error) {
        throw error
    }
});

 driverSchema.methods.isPasswordCorrect= async function(password){
  return await bcrypt.compare(password,this.password);
}
driverSchema.methods.generateAccessToken = function(){
    return jwt.sign({
        _id:this._id,
        email:this.email,
        name:this.name,
        role:"driver",
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn:process.env.ACCESS_TOKEN_EXPIRES_IN,
    }
)
};

driverSchema.methods.generateRefreshToken = function(){
    return jwt.sign({
        _id:this._id,
        role:"driver"
    },
    process.env.REFRESH_TOKEN_SECRET,
    {
      expiresIn:process.env.REFRESH_TOKEN_EXPIRES_IN,
    }
)
};


 driverSchema.methods.toJSON = function(){
    const userObject = this.toObject();
    delete userObject.password;
    delete userObject.refreshToken;
    return userObject;
}


export const Driver = mongoose.model("Driver",driverSchema); 