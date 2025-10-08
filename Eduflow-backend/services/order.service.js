import { CatchAsyncError } from "../middleware/catchAsyncErrors.js";
import OrderModel from "../models/order.model.js";

// Create new order
export const newOrder = CatchAsyncError(async (data, res, next) => {
    const order = await OrderModel.create(data);
    res.status(201).json({
        success: true,
        order,
    });
});

// Get all orders
export const getAllOrdersService = async (res) => {
    const orders = await OrderModel.find().sort({ createdAt: -1 });

    res.status(201).json({
        success: true,
        orders,
    });
};