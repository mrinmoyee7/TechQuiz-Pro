import express from "express";
const router = express.Router();
import controller from "../controller/question_controller.js";
import authTokenRequired from "../middlewares/authTokenRequired.js";


router.get('/questions/:courseId', [authTokenRequired.verifyToken, controller.questionListByCourseId]);
router.get('/type/:courseId/:typeid', [authTokenRequired.verifyToken, controller.questionType]);
router.post('/add/question', [authTokenRequired.verifyToken, controller.addQuestion]);
router.get('/count/question/:id', [authTokenRequired.verifyToken, controller.noOfQuestion]);
router.patch('/update/question/:id', [authTokenRequired.verifyToken, controller.updateQuestion]);
router.delete('/delete/question/:id', [authTokenRequired.verifyToken, controller.deleteQuestion]);


export default router;
