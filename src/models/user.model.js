import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const userSchema= mongoose.Schema({
    username:{
        type:String,
        required:true,
        trim:true,
        lowercase:true,
        index:true,
        unique:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
        index:true
    },
    fullName:{
        type:String,
        required:true,
        trim:true,
        index:true
    },
    password:{
        type:String,
        required:[true,"Password is required"],
    },
    savedLocation: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point"
      },
      coordinates: {
        type: [Number] // [Longitude, Latitude]
      }
    },
    refreshToken:{
        type:String,
    }

},{timestamps:true})


userSchema.pre("save",async function(){
    if(!this.isModified('password')) return ;
    try {
    this.password= await bcrypt.hash(this.password,10);

    } catch (error) {
    throw error;
    }
})

userSchema.methods.isPasswordCorrect = async function(password){
    return await bcrypt.compare(password,this.password)
}

userSchema.methods.generateAccessToken=  function(){
   return jwt.sign(
    {
        _id:this.id,
        email:this.email,
        fullName:this.fullName,
        username:this.username
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
        expiresIn:process.env.ACCESS_TOKEN_EXPIRES_IN
    }
   )
}

userSchema.methods.generateRefreshToken=  function(){
    return jwt.sign(
     {
         _id:this.id,
     },
     process.env.REFRESH_TOKEN_SECRET,
     {
         expiresIn:process.env.REFRESH_TOKEN_EXPIRES_IN
     }
    )
 }  

 userSchema.methods.toJSON = function(){
    const userObject = this.toObject();
    delete userObject.password;
    delete userObject.refreshToken;
    return userObject;
}

export const User = mongoose.model("User",userSchema);