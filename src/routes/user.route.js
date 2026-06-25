import {verifyJWT} from "../middlewares/auth.middleware.js";
import { Router } from "express";
import { registerUser, loginUser, logoutUser, refreshAccessToken } from "../controllers/user.contoller.js";


const router =Router();

//https://localhost3000/api/v1/user/register
router.route("/register").post(registerUser);

//https://localhost3000/api/v1/user/login
router.route("/login").post(loginUser);

//https://localhost3000/api/v1/user/refresh
 router.route("/refresh").post(refreshAccessToken); 


//secured route
//https://localhost3000/api/v1/user/logout
 router.route("/logout").post(verifyJWT,logoutUser);

 export {router as userRouter}