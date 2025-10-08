import express from "express";
import {
  addAnswer,
  addQuestion,
  addReplyToReview,
  addReview,
  deleteCourse,
  editCourse,
  generateVideoUrl,
  getAllCourses,
  getCourseByUser,
  getSingleCourse,
  uploadCourse,
} from "../controllers/course.controller.js";

import { authorizeRoles, isAuthenticated } from "../middleware/auth.js";
import { updateAccessToken } from "../controllers/user.controller.js";

const router = express.Router();

router.post(
  "/create-course",
  isAuthenticated,
  authorizeRoles("admin"),
  uploadCourse,
  updateAccessToken,
);
router.put(
  "/edit-course/:id",
  isAuthenticated,
  authorizeRoles("admin"),
  editCourse,
  updateAccessToken,
);
router.get("/get-course/:id", getSingleCourse);
router.get("/get-courses", getAllCourses);
router.get(
  "/get-course-content/:id",
  isAuthenticated,
  getCourseByUser,
  updateAccessToken,
);
router.put("/add-question", isAuthenticated, addQuestion, updateAccessToken);
router.put("/add-answer", isAuthenticated, addAnswer, updateAccessToken);
router.put("/add-review/:id", isAuthenticated, addReview, updateAccessToken);
router.put(
  "/add-reply",
  isAuthenticated,
  authorizeRoles("admin"),
  addReplyToReview,
  updateAccessToken,
);
router.delete(
  "/delete-course",
  isAuthenticated,
  authorizeRoles("admin"),
  deleteCourse,
  updateAccessToken,
);
router.post("/getVdoCipherOTP", generateVideoUrl);

export default router;
