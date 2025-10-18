import express from "express";
const router = express.Router();
import controller from "../controller/course_controller.js";
import authTokenRequired from "../middlewares/authTokenRequired.js";

router.post('/create/course', [authTokenRequired.verifyToken, controller.course]);
router.post('/create/category', [authTokenRequired.verifyToken, controller.addCategory]);
router.get('/category', [authTokenRequired.verifyToken, controller.categoryList]);
router.get('/courses-list', [authTokenRequired.verifyToken, controller.allCourseList]);
router.get('/courses/:categoryId', [authTokenRequired.verifyToken, controller.courseList]);

export default router;