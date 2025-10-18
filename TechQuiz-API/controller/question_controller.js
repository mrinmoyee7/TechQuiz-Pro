import errorHandler from "../responseHandler/errorHandler.js";
import questionService from "../services/question_service.js";
import userService from "../services/user_service.js";

//When the user clicks on the course_id, the server displays the questions related to that id.
//api/questions/:courseId
const questionListByCourseId = (req, res) => {
    try {
        const user_details = req.userDetails;
        const userID = user_details._id;

        const course_id = req.params.courseId;

        const validUser = userService.getUserById(userID, res);

        if (validUser) {
            questionService.questionList(course_id, res);
        }
    }
    catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);
    }
}

//When the user clicks on a question type, it will display questions of that type.
const questionType = async (req, res) => {
    try {
        const user_details = req.userDetails;
        const userID = user_details._id;

        const courseID = req.params.courseId;
        const ID = req.params.typeid;

        const validUser = userService.getUserById(userID, res);
        if (validUser) {
            questionService.listOfTypesOfQuestion(courseID, ID, res);
        }
    }
    catch (err) {
        console.log(err)

    }
}

//add question:::
// This API used By the Admin
const addQuestion = (req, res) => {
    try {
        const user_details = req.userDetails;
        console.log(user_details);

        const questionDetails = {
            course_id: req.body.course_id,
            course_name: req.body.course_name,
            question_text: req.body.question_text,
            options: req.body.options,
            correct_answer: req.body.correct_answer,
            difficulty_level: req.body.difficulty_level
        }
        if (user_details[0].role == "ADMIN") {
            questionService.AddQuestion(questionDetails, res);

        } else {
            errorHandler(400, "Invalid Token.Please enter a valid token", res);
        }
    } catch (err) {
        console.log(err);
    }

}

//fetch the No of Question
const noOfQuestion = (req, res) => {
    try {
        const user_details = req.userDetails;
        console.log(user_details);
        const userID = user_details._id;
        console.log(userID);

        const id = req.params.id;
        const validUser = userService.getUserById(userID, res);

        if (validUser) {
            questionService.question_count(id, res)
        }

    }
    catch (err) {
        console.log(err);
    }
}






// When the admin wants to modify a question, they use the course_id to modify that question.
//Edit question
const updateQuestion = async (req, res) => {
    try {

        const user_details = req.userDetails;
        console.log(user_details);

        const id = req.params.id;

        const editQuesField = {
            question_text: req.body.question_text,
            options: req.body.options,
            correct_answer: req.body.correct_answer
        }
        console.log(editQuesField, "edit")

        if (user_details[0].role == "ADMIN") {
            await questionService.edit_Question(id, editQuesField, res);
        } else {
            errorHandler( 400, "Invalid Token.Please enter a valid token", res, null);
        }
    }
    catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res, null);
    }
}





//When an admin deletes a specific question, this API will be called.
const deleteQuestion = async (req, res) => {
    try {
        const user_details = req.userDetails;
        console.log(user_details);

        const id = req.params.id;
        if (user_details[0].role == "ADMIN") {
            questionService.deleteQuestionById(id, res);
        } else {
            errorHandler(400, "Invalid Token.Please enter a valid token", res);
        }
    }
    catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);
    }
};
const controller = {
    questionListByCourseId,
    questionType,
    addQuestion,
    noOfQuestion,
    updateQuestion,
    deleteQuestion
}
export default controller;
