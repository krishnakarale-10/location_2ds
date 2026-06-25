import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors({origin:process.env.CORS_ORIGIN, credentials:true}));
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit:"16kb"}));
app.use(express.static("public"));
app.use(cookieParser());



//routes import
import {userRouter} from "./routes/user.route.js";
import {orderRouter} from "./routes/order.route.js";
import {driverRouter} from "./routes/driver.route.js";


//routes declaration
app.use("/api/v1/user",userRouter);
app.use("/api/v1/order",orderRouter);
app.use("/api/v1/driver",driverRouter);
export {app};
