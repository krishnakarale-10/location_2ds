import {verifyDriverJWT} from "../middlewares/driver.auth.middleware.js";
import { Router } from "express";
import {registerDriver,loginDriver,logoutDriver,refreshAccessTokenOfDriver} from "../controllers/driver.auth.controller.js";
import {updateLocationOfDriver,acceptOrder,updateRideStatus,getPendingOrder,getDriverProfile,getNearbyDrivers} from "../controllers/driver.ops.controller.js";

const router =Router();

router.route("/register-driver").post(registerDriver);
router.route("/login-driver").post(loginDriver);
router.route("/refresh-driver").post(refreshAccessTokenOfDriver);
router.route("/nearby").get(getNearbyDrivers);

//secured routes
router.route("/logout-driver").post(verifyDriverJWT,logoutDriver);  
router.route("/update-location").patch(verifyDriverJWT,updateLocationOfDriver);
router.route("/accept-order").post(verifyDriverJWT,acceptOrder);
router.route("/update-ride-status").post(verifyDriverJWT,updateRideStatus);
router.route("/get-pending-order").get(verifyDriverJWT,getPendingOrder);

export {router as driverRouter}