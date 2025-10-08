import express from "express";
import { authorizeRoles, isAuthenticated } from "../middleware/auth.js";
import {
  getAllOrders,
  paymentRazorpay,
  verifyRazorpay,
} from "../controllers/order.controller.js";
import { updateAccessToken } from "../controllers/user.controller.js";

const router = express.Router();

router.get(
  "/get-orders",
  isAuthenticated,
  authorizeRoles("admin"),
  getAllOrders,
  updateAccessToken,
);

// Add new routes for Razorpay payment and verification
router.post("/payment-razorpay",isAuthenticated, paymentRazorpay);
router.post("/verifyRazorpay",isAuthenticated, verifyRazorpay);

export default router;
