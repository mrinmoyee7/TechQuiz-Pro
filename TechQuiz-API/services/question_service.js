
import Question from "../models/Question.js";
import Course from "../models/Course.js"
import Quiz from "../models/Quiz.js"
import responseHandler from "../responseHandler/response_handler.js";
import errorHandler from "../responseHandler/errorHandler.js";
import successHandler from "../responseHandler/successHandler.js";


const questionList = async (course_id, res) => {
    try {
        const questions = await Question.find({ course_id });
        const quizAttempt = await Quiz.findOne({ course_id }).sort({ created_at: -1 }); // Sort by created_at field in descending order

        const responseData = questions.map(question => ({
            _id: question._id,
            quiz_id: quizAttempt ? quizAttempt._id : null,
            course_id: question.course_id,
            course_name: question.course_name,
            question_text: question.question_text,
            options: question.options,
            correct_answer: question.correct_answer
        }));

        successHandler(200, "Fetch the Question List", res, responseData);
    } catch (err) {
        console.log(err);
        errorHandler(400, "Please select a valid course", res);
    }
}

// question Count
const question_count = async (id, res) => {
    try {

        const categoryName = await Course.findOne({ _id: id }).select('category_name');

        const noOfQuestion = await Question.countDocuments({ course_id: id });

        const responseData = ({
            _id: categoryName._id,
            category_name: categoryName.category_name,
            totalQuestion: noOfQuestion,
            totalmark: noOfQuestion * 2,
        });

        successHandler(200, "Fetch No Of  Questions ", res, responseData);


    } catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);

    }
}

// fetch the List of types of question
const listOfTypesOfQuestion = async (courseID, ID, res) => {
    try {
        const question = await Question.find({ course_id: courseID, 'difficulty_level': ID });
        console.log(question);
        successHandler(200, "Fetch the Question Type", res);


    } catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);
    }

}
// Add a new Question
const AddQuestion = async (questionDetails, res) => {
    try {


        const check = await Course.find({ _id: questionDetails.course_id });

        const checkCourse = check.find((course_name) =>
            course_name
        );


        const checkCourseName = checkCourse.course_name;

        if (checkCourseName !== questionDetails.course_name) {
            throw `PLease enter a valid course name and choose a course name of this type: ${checkCourseName}`
        } else {
            const newQuestion = new Question({
                course_id: questionDetails.course_id,
                course_name: questionDetails.course_name,
                question_text: questionDetails.question_text,
                options: questionDetails.options,
                correct_answer: questionDetails.correct_answer,
                difficulty_level: questionDetails.difficulty_level,
            });
            const savedData = await newQuestion.save();
            successHandler(200, "Question added successfully", res);
            console.log(savedData);
        }

    } catch (err) {
        console.log(err);
        errorHandler(400, err, res);
    }
}
// Particular question has been updated
const edit_Question = async (id, editQuesField, res) => {
    console.log(editQuesField);
    console.log(id, "id");
    try {
        // const Questionid = await Question.findOne({ _id: id });
        // console.log(Questionid);
        const editQuestion = {
            question_text: editQuesField.question_text,
            options: editQuesField.options,
            correct_answer: editQuesField.correct_answer
        }
        const newQuestion = await Question.findOneAndUpdate({ _id: id }, editQuestion);
        console.log(newQuestion, "Jayeeta");
        successHandler(200, "The Question was edited Successfully",res, newQuestion );

    } catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res, null);
    }
}


// Delete a question using ID.
const deleteQuestionById = async (id, res) => {
    try {
        let deleteId = false;
        const data = await Question.findById({ _id: id });
        if (!data) {
            console.log("Invalid Id");
            errorHandler(400, "Invalid question Id.", res);

        }
        deleteId = await Question.deleteOne({ _id: id });
        successHandler(200, "The Question was deleted successfully",res, deleteId);
        console.log(data);

    } catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res, null);
    }
}

const questionService = {
    questionList,
    question_count,
    listOfTypesOfQuestion,
    AddQuestion,
    edit_Question,
    deleteQuestionById
}
export default questionService;