import {Router} from "express"
import {createOrder,getOrderID} from "../controllers/order.controller.js"
import {verifyJWT} from "../middlewares/auth.middleware.js"

const router =Router();

router.route("/create-order").post(verifyJWT,createOrder);
router.route("/:orderID").get(verifyJWT,getOrderID);

export {router as orderRouter}