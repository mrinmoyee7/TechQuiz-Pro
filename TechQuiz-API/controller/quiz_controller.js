import dotenv from "dotenv";
dotenv.config();
import Quiz from "../models/Quiz.js";
import QuizResponse from "../models/quizResponse.js";
import responseHandler from "../responseHandler/response_handler.js";
import errorHandler from "../responseHandler/errorHandler.js";
import successHandler from "../responseHandler/successHandler.js";
import Question from "../models/Question.js"
import quizService from "../services/quiz_service.js";
import userService from "../services/user_service.js";

// User will start the quiz and save the quiz data
const quizStart = async (req, res) => {

    try {

        const user_details = req.userDetails;
        console.log(user_details);
        const userID = user_details._id;
        console.log(userID);


        const id = req.params.courseId;
        const quiz = new Quiz({
            user_id: userID,
            course_id: id,
            created_at: Date.now(),
            maxtime: 300,
            score: req.body.totalMark,
        })
        const validUser = userService.getUserById(userID, res);
        if (validUser) {
            const quizData = await quizService.savedData(quiz, res);
            console.log(quizData);
            successHandler(200, " Start quiz data saved successfully", res);
        }
    } catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);
    }
}

// Save the quiz response for the user.
const submitResponse = (req, res) => {
    try {

        const user_details = req.userDetails;
        const userID = user_details[0]._id;

        const saveResponseDetails = {
            quiz_id: req.body.quiz_id,
            question_id: req.body.question_id,
            chosen_answer: req.body.chosen_answer,
            correct_answer: req.body.correct_answer,
            skipped_question: false,
            started_at: new Date()

        }
        const validUser = userService.getUserById(userID, res);

        if (validUser) {
            quizService.savedResponse(userID, saveResponseDetails, res);
        }

    } catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);
    }
}

// Fetch submitted response for particular user
const getResponse = (req, res) => {

    try {
        const user_details = req.userDetails;
        console.log(user_details);
        const userID = user_details._id;
        console.log(userID);

        const quizId = req.params.quizID;
        const questionId = req.params.questionID;

        const validUser = userService.getUserById(userID, res);
        if (validUser) {
            quizService.getResponse(quizId, questionId, res);
        }

    } catch (err) {
        console.log(err);
        errorHandler(400, err, res);

    }
};



// Score save with userDetails .
const result = (req, res) => {
    try {

        const user_details = req.userDetails;
        console.log(user_details);
        const userID = user_details[0]._id;
        console.log(userID);

        const data = {
            user_id: userID,
            courseId: req.params.courseID,
            quizId: req.params.quizID,
        }


        const validUser = userService.getUserById(userID, res);
        if (validUser) {
            quizService.result(data, res);
        }
    } catch (err) {
        console.log(err);
    }

}

// Fetch Review Quiz for particular user
const reviewQuiz = (req, res) => {

    try {
        const user_details = req.userDetails;
        console.log(user_details);
        const userID = user_details._id;
        console.log(userID);

        const quizId = req.params.quizID;
        const courseId = req.params.courseID;

        const validUser = userService.getUserById(userID, res);
        if (validUser) {
            quizService.reviewQuiz(quizId, courseId, res);
        }

    } catch (err) {
        console.log(err);
        errorHandler(400, err, res);

    }
};

// Fetch the leaderBoard
const leaderBoard = (req, res) => {
    try {
        const user_details = req.userDetails;
        console.log(user_details);
        const userID = user_details._id;
        // console.log(userID);

        const courseId = req.params.courseID;

        const validUser = userService.getUserById(userID, res);
        if (validUser) {
            quizService.leaderBoard(courseId, res);
        }
    } catch (err) {
        console.log(err);
    }

};

// Fetch the Dashboard
const dashboard = (req, res) => {
    try {
        const user_details = req.userDetails;
        console.log(user_details);
        const userID = user_details[0]._id;
        console.log(userID);

        const validUser = userService.getUserById(userID, res);
        if (validUser) {
            quizService.dashboard(userID, res);
        }
    } catch (err) {
        console.log(err);
    }

};

const controller = {
    quizStart,
    submitResponse,
    getResponse,
    result,
    reviewQuiz,
    leaderBoard,
    dashboard

}
export default controller


