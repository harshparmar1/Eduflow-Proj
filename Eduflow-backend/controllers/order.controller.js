import path from "path";
import ejs from "ejs";
import stripePackage from "stripe";
import dotenv from "dotenv";
import userModel from "../models/user.model.js";
import ErrorHandler from "../utils/ErrorHandler.js";
import CourseModel from "../models/course.model.js";
import { getAllOrdersService, newOrder } from "../services/order.service.js";
import NotificationModel from "../models/notification.model.js";
import { CatchAsyncError } from "../middleware/catchAsyncErrors.js";
import Razorpay from "razorpay";
import sendMail from "../utils/sendMail.js";

dotenv.config();

const razorpayInstance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Get all orders (Admin only)
export const getAllOrders = CatchAsyncError(async (req, res, next) => {
  try {
    await getAllOrdersService(res);
  } catch (error) {
    return next(new ErrorHandler(error.message, 400));
  }
});

// Payment initiation logic
export const paymentRazorpay = CatchAsyncError(async (req, res, next) => {
  try {
    const { courseId } = req.body;
    const course = await CourseModel.findById(courseId);

    if (!course) {
      return next(new ErrorHandler("Course not found", 404));
    }

    const options = {
      amount: course.price * 100, // Convert to smallest currency unit
      currency: "INR",
      receipt: courseId,
    };

    const order = await razorpayInstance.orders.create(options);
    res.json({ success: true, order });
  } catch (error) {
    console.error("Razorpay Order Creation Error:", error);
    res.json({ success: false, message: error.message });
  }
});

export const verifyRazorpay = CatchAsyncError(async (req, res, next) => {
  try {
    console.log("Starting verifyRazorpay function...");
    const { razorpay_order_id, courseId, userId } = req.body;
    console.log("Request body:", req.body);

    const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id);
    console.log("Fetched order info from Razorpay:", orderInfo);

    if (orderInfo.status !== "paid") {
      console.log("Payment status is not 'paid'.");
      return res.json({ success: false, message: "Payment Failed" });
    }

    const user = await userModel.findById(userId);
    if (!user) {
      console.log("User not found:", userId);
      return next(new ErrorHandler("User not found", 404));
    }

    const course = await CourseModel.findById(courseId);
    if (!course) {
      return next(new ErrorHandler("Course not found", 404));
    }

    // Check if course is already purchased
    if (user.courses.some((item) => item.toString() === courseId)) {
      return next(
        new ErrorHandler("You have already purchased this course", 400)
      );
    }

    const orderData = {
      courseId: course._id,
      userId: user._id,
      payment_info: { id: razorpay_order_id, status: "paid" },
    };

    // Create notification
    await NotificationModel.create({
      userId: user._id.toString(),
      title: "New Order",
      message: `${user.name} has purchased ${course.name}`,
    });

    // Update user courses
    user.courses.push(course._id);
    await user.save();

    // Update course purchase count
    course.purchased += 1;
    await course.save();

    // Send email
    const mailData = {
      order: {
        _id: course._id.toString().slice(0, 6),
        name: course.name,
        price: course.price,
        date: new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
      },
    };

    try {
      await sendMail({
        email: user.email,
        subject: "Order Confirmation",
        template: "order-confirmation.ejs",
        data: mailData,
      });
    } catch (emailError) {
      console.log("Email sending failed: ", emailError);
    }
    await newOrder(orderData, res, next);
  } catch (error) {
    console.error("verifyRazorpay error:", error);
    return next(new ErrorHandler(error.message, 500));
  }
});
