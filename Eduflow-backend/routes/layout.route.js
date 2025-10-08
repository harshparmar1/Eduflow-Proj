import express from "express";
import { authorizeRoles, isAuthenticated } from "../middleware/auth.js";
import {
  createLayout,
  editLayout,
  getLayoutByType,
} from "../controllers/layout.controller.js";
import { updateAccessToken } from "../controllers/user.controller.js";

const router = express.Router();

// Create layout
router.post(
  "/create-layout",
  isAuthenticated,
  authorizeRoles("admin"),
  createLayout,
  updateAccessToken,
);

// Edit layout
router.put(
  "/edit-layout",
  isAuthenticated,
  authorizeRoles("admin"),
  editLayout,
  updateAccessToken,
);

// Get layout by type
router.get("/get-layout/:type", getLayoutByType);

export default router;
