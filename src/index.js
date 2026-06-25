import ConnectDB from "./database/DB_connection.js";
import {app} from  "./app.js";
import dotenv from "dotenv";
dotenv.config({path:"./.env"})

ConnectDB()
.then(()=>{
    app.on("error",(error)=>{
        console.log("Error in DB connection", error);
        throw error;
    })
    app.listen(process.env.PORT || 8000,()=>{
        console.log(`Server is running on port http://localhost:${process.env.PORT}`);
    })
})
.catch((error)=>{
    console.log("Error in DB connection", error);
    process.exit(1);
})
