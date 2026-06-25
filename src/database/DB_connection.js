import mongoose from "mongoose";
import {DB_name} from "../constant.js"

const ConnectDB = async ()=>{
    try {
       const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}${DB_name}`);
       console.log(`\n MongoDB connected: ${connectionInstance.connection.host} \n`);

    } catch (error) {
        console.error("Error in DB connection", error);
        process.exit(1);
    }
}

export default ConnectDB;