import express from "express";
const router = express.Router();
import controller from "../controller/quiz_controller.js";
import authTokenRequired from "../middlewares/authTokenRequired.js";

router.post('/quiz/:courseId', [authTokenRequired.verifyToken, controller.quizStart]);
router.post('/quiz-response', [authTokenRequired.verifyToken, controller.submitResponse]);
router.get('/get-response/:quizID/:questionID', [authTokenRequired.verifyToken, controller.getResponse]);
router.post('/result/:courseID/:quizID', [authTokenRequired.verifyToken, controller.result]);
router.get('/reviewQuiz/:quizID/:courseID', [authTokenRequired.verifyToken, controller.reviewQuiz]);
router.get('/leader-board/:courseID', [authTokenRequired.verifyToken, controller.leaderBoard]);
router.get('/dashboard', [authTokenRequired.verifyToken, controller.dashboard]);

export default router;