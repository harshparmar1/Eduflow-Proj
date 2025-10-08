import express from "express";
import {
  activateUser,
  deleteUser,
  getAllUsers,
  getUserInfo,
  loginUser,
  logoutUser,
  registrationUser,
  socialAuth,
  updateAccessToken,
  updatePassword,
  updateProfilePicture,
  updateUserInfo,
  updateUserRole,
} from "../controllers/user.controller.js";

import { authorizeRoles, isAuthenticated } from "../middleware/auth.js";

const router = express.Router();

router.post("/registration", registrationUser);
router.post("/activate-user", activateUser);
router.post("/login", loginUser);
router.get("/logout", isAuthenticated, logoutUser);
router.get("/refresh", updateAccessToken);
router.get("/me", isAuthenticated, getUserInfo, updateAccessToken);
router.post("/social-auth", socialAuth);
router.put(
  "/update-user-info",
  isAuthenticated,
  updateUserInfo,
  updateAccessToken,
);
router.put(
  "/update-user-password",
  isAuthenticated,
  updatePassword,
  updateAccessToken,
);
router.put(
  "/update-user-avatar",
  isAuthenticated,
  updateProfilePicture,
  updateAccessToken,
);
router.get("/get-users", isAuthenticated, authorizeRoles("admin"), getAllUsers);
router.put(
  "/update-user",
  isAuthenticated,
  authorizeRoles("admin"),
  updateUserRole,
  updateAccessToken,
);
router.delete(
  "/delete-user",
  isAuthenticated,
  authorizeRoles("admin"),
  deleteUser,
  updateAccessToken,
);

export default router;
