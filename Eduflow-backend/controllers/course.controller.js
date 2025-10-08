import cloudinary from "cloudinary";
import ErrorHandler from "../utils/ErrorHandler.js";
import { CatchAsyncError } from "../middleware/catchAsyncErrors.js";
import {
  createCourse,
  getAllCoursesService,
} from "../services/course.service.js";
import CourseModel from "../models/course.model.js";
import ejs from "ejs";
import path from "path";
import sendMail from "../utils/sendMail.js";
import NotificationModel from "../models/notification.model.js";
import userModel from "../models/user.model.js";
import axios from "axios";

// Add this new function
const syncCoursesWithAdmins = async () => {
  try {
    // Get all courses
    const allCourses = await CourseModel.find();

    // Get all admin users
    const adminUsers = await userModel.find({ role: "admin" });

    // Update each admin's courses array
    const updatePromises = adminUsers.map(async (admin) => {
      // Get existing course IDs from admin's courses
      const existingCourseIds = admin.courses.map((course) =>
        course._id ? course._id.toString() : course.toString()
      );

      // Filter courses that admin doesn't have
      const coursesToAdd = allCourses.filter(
        (course) => !existingCourseIds.includes(course._id.toString())
      );

      // Only update if there are new courses to add
      if (coursesToAdd.length > 0) {
        return userModel.findByIdAndUpdate(
          admin._id,
          {
            $push: {
              courses: {
                $each: coursesToAdd,
              },
            },
          },
          { new: true }
        );
      }
      return admin; // return unchanged if no new courses
    });

    await Promise.all(updatePromises);
    return true;
  } catch (error) {
    console.error("Error syncing courses with admins:", error);
    return false;
  }
};

//upload course
export const uploadCourse = CatchAsyncError(async (req, res, next) => {
  try {
    const data = req.body;
    const thumbnail = data.thumbnail;
    if (thumbnail) {
      const myCloud = await cloudinary.v2.uploader.upload(thumbnail, {
        folder: "courses",
      });

      data.thumbnail = {
        public_id: myCloud.public_id,
        url: myCloud.secure_url,
      };
    }
    createCourse(data, res, next);
  } catch (error) {
    return next(new ErrorHandler(error.message, 500));
  }
});

//edit course
const editCourse = CatchAsyncError(async (req, res, next) => {
  try {
    const data = req.body;
    const thumbnail = data.thumbnail;

    if (thumbnail) {
      const myCloud = await cloudinary.v2.uploader.upload(thumbnail, {
        folder: "courses",
      });

      data.thumbnail = {
        public_id: myCloud.public_id,
        url: myCloud.secure_url,
      };
    }

    const courseId = req.params.id;

    const course = await CourseModel.findByIdAndUpdate(
      courseId,
      {
        $set: data,
      },
      {
        new: true,
      }
    );

    res.status(201).json({
      success: true,
      course,
    });
  } catch (error) {
    return next(new ErrorHandler(error.message, 500));
  }
});

//get single course --- without purchasing
const getSingleCourse = CatchAsyncError(async (req, res, next) => {
  try {
    const courseId = req.params.id;

    const course = await CourseModel.findById(courseId);

    if (!course) {
      return next(new ErrorHandler("Course not found", 404));
    }

    res.status(200).json({
      success: true,
      course,
    });
  } catch (error) {
    return next(new ErrorHandler(error.message, 500));
  }
});

//get all courses --- without purchasing
const getAllCourses = CatchAsyncError(async (req, res, next) => {
  try {
    const courses = await CourseModel.find();

    syncCoursesWithAdmins();

    res.status(200).json({
      success: true,
      courses,
    });
  } catch (error) {
    return next(new ErrorHandler(error.message, 500));
  }
});

//get course content -- only for valid user
const getCourseByUser = CatchAsyncError(async (req, res, next) => {
  try {
    const userCourseList = req.user?.courses;
    const courseId = req.params.id;

    const courseExists = userCourseList?.find(
      (course) => course._id.toString() === courseId
    );

    if (!courseExists) {
      return next(
        new ErrorHandler("You are not eligible to access this course", 404)
      );
    }
    const course = await CourseModel.findById(courseId);

    const content = course?.courseData;

    res.status(200).json({
      success: true,
      content,
      course,
    });
  } catch (error) {
    return next(new ErrorHandler(error.message, 500));
  }
});

//add question in course
const addQuestion = CatchAsyncError(async (req, res, next) => {
  try {
    const { question, courseId, contentId } = req.body;
    const course = await CourseModel.findById(courseId);

    if (!course) {
      return next(new ErrorHandler("Course not found", 404));
    }

    const user = await userModel.findById(req.user?._id);

    if (!user) {
      return next(new ErrorHandler("User not found", 404));
    }

    // Find the specific courseData content
    const courseContent = course.courseData.find(
      (item) => item._id.toString() === contentId
    );

    if (!courseContent) {
      return next(new ErrorHandler("Course content not found", 404));
    }

    // Initialize questions array if it doesn't exist
    if (!courseContent.questions) {
      courseContent.questions = [];
    }

    // Create a new question object
    const newQuestion = {
      user,
      question,
      questionReplies: [],
    };

    // Add this question to our course content
    courseContent.questions.push(newQuestion);

    await course.save();

    // Create notification for admin
    await NotificationModel.create({
      userId: user._id.toString(),
      title: "New Question Received",
      message: `${user.name} has asked a new question in ${course.name}`,
    });

    res.status(200).json({
      success: true,
      course,
    });
  } catch (error) {
    return next(new ErrorHandler(error.message, 500));
  }
});

//add answer in course question
const addAnswer = CatchAsyncError(async (req, res, next) => {
  try {
    const { answer, courseId, questionId, contentId } = req.body;

    // Fetch the course from the database
    const course = await CourseModel.findById(courseId);
    if (!course) {
      console.log("Course not found:", courseId);
      return next(new ErrorHandler("Course not found", 404));
    }

    // Fetch the user from the database
    const user = await userModel.findById(req.user?._id);
    if (!user) {
      console.log("User not found:", req.user?._id);
      return next(new ErrorHandler("User not found", 404));
    }

    // Find the content in the course
    const courseContent = course?.courseData?.find((item) =>
      item._id.equals(contentId)
    );
    if (!courseContent) {
      console.log("Content not found:", contentId);
      return next(new ErrorHandler("Content not found in this course", 404));
    }

    // Ensure questions exist in the course
    if (!courseContent.questions || !Array.isArray(courseContent.questions)) {
      console.log("Questions array missing or not an array in course:", course);
      return next(new ErrorHandler("Questions not found in this course", 404));
    }

    // Find the question
    const question = courseContent.questions.find(
      (item) => item._id.toString() === questionId
    );

    if (!question) {
      console.log("Question not found:", questionId);
      return next(new ErrorHandler("Question not found", 404));
    }

    // Create a new answer object
    const newAnswer = {
      user,
      answer,
    };

    // Add this answer to our question
    question.questionReplies.push(newAnswer);

    await course.save();

    console.log('courseContent: ', question.user._id )
    console.log('courseContent2: ', user._id )
    // Create notification for the user who asked the question 
    if (question.user._id.toString() !== user._id.toString()) {
      const data = {
        name: question.user.name,
        title: courseContent.title, 
      };

      try {
        await sendMail({
          email: question.user.email, // Ensure email is provided
          subject: "Question Reply",
          template: "question-reply.ejs", // Ensure template exists
          data, // Pass the data object
        });
        console.log("Email sent successfully");
      } catch (error) {
        console.error("Email sending failed:", error.message);
        // Log the error but don't block the response
      }
    }

    res.status(200).json({
      success: true,
      course,
    });
  } catch (error) {
    console.log("Unexpected error:", error.message);
    return next(new ErrorHandler(error.message, 500));
  }
});

//add review in course
const addReview = CatchAsyncError(async (req, res, next) => {
  try {
    const userCourse = req.user?.courses;
    const courseId = req.params.id;

    // Fixed version - return the comparison and convert to string
    const courseExists = userCourse?.some(
      (course) => course._id.toString() === courseId.toString()
    );

    if (!courseExists) {
      return next(
        new ErrorHandler("You are not eligible to access this course", 404)
      );
    }

    const course = await CourseModel.findById(courseId);

    if (!course) {
      return next(new ErrorHandler("Course not found", 404));
    }

    const user = await userModel.findById(req.user?._id);

    if (!user) {
      return next(new ErrorHandler("User not found", 404));
    }

    const { rating, review } = req.body;

    const reviewData = {
      user,
      rating,
      comment: review,
    };

    course.reviews.push(reviewData);

    let avg = 0;

    course.reviews.forEach((rev) => {
      avg += rev.rating;
    });

    course.ratings = avg / course.reviews.length;

    await course.save();

    // Create notification
    await NotificationModel.create({
      userId: user._id.toString(), // Make sure to provide userId
      title: "New Review Received",
      message: `${user.name} has given a review in ${course.name}`,
    });

    res.status(200).json({
      success: true,
      course,
    });
  } catch (error) {
    return next(new ErrorHandler(error.message, 500));
  }
});

//add reply in review
const addReplyToReview = CatchAsyncError(async (req, res, next) => {
  try {
    const { comment, courseId, reviewId } = req.body;

    const course = await CourseModel.findById(courseId);

    if (!course) {
      return next(new ErrorHandler("Course not found", 404));
    }

    const review = course?.reviews?.find(
      (rev) => rev._id.toString() === reviewId
    );

    if (!review) {
      return next(new ErrorHandler("Review not found", 404));
    }

    const replyData = {
      user: req.user,
      comment,
    };

    if (!review.commentReplies) {
      review.commentReplies = [];
    }

    review.commentReplies?.push(replyData);

    await course?.save();

    res.status(200).json({
      success: true,
      course,
    });
  } catch (error) {
    return next(new ErrorHandler(error.message, 500));
  }
});

//get all courses --- only for admin
const getAllUsers = CatchAsyncError(async (req, res, next) => {
  try {
    getAllCoursesService(res);
  } catch (error) {
    return next(new ErrorHandler(error.message, 400));
  }
});

//Delete course --- only for admin
const deleteCourse = CatchAsyncError(async (req, res, next) => {
  try {
    const { id } = req.body;

    const course = await CourseModel.findById(id);

    if (!course) {
      return next(new ErrorHandler("Course not found", 404));
    }

    await course.deleteOne({ id });

    res.status(200).json({
      success: true,
      message: "Course Deleted Successfully",
    });
  } catch (error) {
    return next(new ErrorHandler(error.message, 400));
  }
});

const generateVideoUrl = CatchAsyncError(async (req, res, next) => {
  try {
    const { videoId } = req.body;

    if (!videoId) {
      return next(new ErrorHandler("Video ID is required", 400));
    }

    const response = await axios.post(
      `https://dev.vdocipher.com/api/videos/${videoId}/otp`,
      {},
      {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Apisecret ${process.env.VDOCIPHER_API_SECRET}`,
        },
        params: {
          ttl: 300,
        },
      }
    );
    console.log(
      "process.env.VDOCIPHER_API_SECRET: ",
      process.env.VDOCIPHER_API_SECRET
    );

    console.log("VdoCipher API Response:", response.data);
    res.json(response.data);
  } catch (error) {
    console.error("Axios Error:", error.response?.data || error.message);
    return next(
      new ErrorHandler(error.response?.data?.message || error.message, 400)
    );
  }
});

// Export all functions
export {
  editCourse,
  getSingleCourse,
  getAllCourses,
  getCourseByUser,
  addQuestion,
  addAnswer,
  addReview,
  addReplyToReview,
  getAllUsers,
  deleteCourse,
  generateVideoUrl,
};
