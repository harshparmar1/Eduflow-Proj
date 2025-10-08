import userModel from "../models/user.model.js";

// Get user by ID
export const getUserById = async (id, res) => {
    const user = await userModel.findById(id);

    if (user) {
        res.status(201).json({
            success: true,
            user,
        });
    }
};

// Get all users
export const getAllUsersService = async (res) => {
    const users = await userModel.find().sort({ createdAt: -1 });

    res.status(201).json({
        success: true,
        users,
    });
};

// Update user role
export const updateUserRoleService = async (res, id, role) => {
    const user = await userModel.findByIdAndUpdate(id, { role }, { new: true });

    res.status(201).json({
        success: true,
        user,
    });
};