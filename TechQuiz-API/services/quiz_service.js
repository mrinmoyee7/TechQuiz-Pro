
import QuizResponse from "../models/quizResponse.js";
import Quiz from "../models/Quiz.js";
import Question from "../models/Question.js";
import Result from "../models/Result.js"
import User from "../models/User.js"
import Course from "../models/User.js"
import responseHandler from "../responseHandler/response_handler.js";
import errorHandler from "../responseHandler/errorHandler.js";
import successHandler from "../responseHandler/successHandler.js";
import Category from "../models/Category.js";

// Quiz data has been saved
const savedData = async (quiz, res) => {
    try {
        const data = await quiz.save();
        console.log(data);
        // console.log(data._id);
        return data._id
    }
    catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);
    }
}

// Response has been saved for the particular user
const savedResponse = async (userID, saveResponseDetails, res) => {
    try {

        const userResponse = new QuizResponse({
            quiz_id: saveResponseDetails.quiz_id,
            user_id: userID,
            question_id: saveResponseDetails.question_id,
            chosen_answer: saveResponseDetails.chosen_answer,
            skipped_question: saveResponseDetails.skipped_question,
            started_at: saveResponseDetails.started_at,
            correct_answer: saveResponseDetails.correct_answer
        })
        const correct_ans1 = await Question.findById({ _id: saveResponseDetails.question_id });
        const correctAns = correct_ans1.correct_answer;
        if (userResponse.chosen_answer != "") {
            saveResponseDetails.skipped_question = false;
        } else {
            saveResponseDetails.skipped_question = true;
        }
        userResponse.skipped_question = saveResponseDetails.skipped_question;
        userResponse.correct_answer = correctAns;
        await userResponse.save();
        console.log(userResponse);
        successHandler(200, "Quiz Response saved successfully ", res, userResponse);

    } catch (err) {
        console.log(err);
        errorHandler(400, "Server Error", res);

    }
}


//User has the ability to review the quiz 

const reviewQuiz = async (quizId, courseId, res) => {


    try {


        const quiz_responses = await QuizResponse.find({ quiz_id: quizId });

        // Create an object to store the latest responses for each question ID
        const latestResponsesMap = {};

        quiz_responses.forEach(response => {
            const key = response.question_id; // Use question_id as the key for comparison
            if (!(key in latestResponsesMap) || new Date(response.started_at) > new Date(latestResponsesMap[key].started_at)) {
                latestResponsesMap[key] = response;
            }
        });

        // Convert the object values to an array of unique responses
        const quiz_responseData = Object.values(latestResponsesMap);

        // Create an array to store results
        const results = [];

        for (const response of quiz_responseData) {
            const question = await Question.findOne({ _id: response.question_id });

            // Add options and question_text to the response object
            const resultItem = {
                ...response._doc,  // Copy existing fields from response object
                options: question.options,
                question_text: question.question_text
            };

            results.push(resultItem);
        }


        successHandler(200, "Fetch the Review Quiz", res, results);

    } catch (err) {
        console.log(err);
        responseHandler(404, "Quiz id is not found", res);
    }
}



// Score save with userDetails .
const result = async (data, res) => {

    try {

        // const findQuizDetails = await QuizResponse.find({ quiz_id: data.quizId, skipped_question: false });

        const quiz_responses = await QuizResponse.find({ quiz_id: data.quizId, skipped_question: false }).sort({ started_at: -1 });

        // Create an object to store the latest responses for each question ID
        const latestResponsesMap = {};

        quiz_responses.forEach(response => {
            const key = response.question_id; // Use question_id as the key for comparison
            if (!(key in latestResponsesMap) || new Date(response.started_at) > new Date(latestResponsesMap[key].started_at)) {
                latestResponsesMap[key] = response;
            }
        });

        // Convert the object values to an array of unique responses
        const findQuizDetails = Object.values(latestResponsesMap);


        let correctCount = 0;
        let wrongCount = 0;
        let totalCorrectCount = 0;
        let totalWrongCount = 0;


        for (const response of findQuizDetails) {
            if (response.chosen_answer === response.correct_answer) {
                correctCount += 2; // Each correct answer carries a weight of +2 marks
                totalCorrectCount++;
            } else {
                wrongCount -= 0.5; // Each wrong answer carries a weight of -0.5 marks
                totalWrongCount++;
            }
        }

        // Calculate total score
        const totalScore = correctCount + wrongCount;

        let totalCount = totalCorrectCount + totalWrongCount;

        const fetchScore = totalScore;
        const input = fetchScore / 4;
        let ratingMsg = '';

        if (input >= 0 && input <= 1) {
            ratingMsg = "Very poor";
            console.log("Very poor");
        } else if (input >= 1 && input <= 2) {
            ratingMsg = "Poor";
            console.log("Poor");
        } else if (input >= 2 && input <= 3) {
            ratingMsg = "Average";
            console.log("Average");
        } else if (input >= 3 && input <= 4) {
            ratingMsg = "Good";
            console.log("Good");
        } else if (input >= 4 && input <= 5) {
            ratingMsg = "Very Good";
            console.log("Very Good");
        } else {
            ratingMsg = "Negative";
            console.log("Negative");
        };


        const totalmark = await Quiz.find({ _id: data.quizId }).select('score');

        const exitResult = await Result.find({ quiz_id: data.quizId }).select('_id submitQuiz');


        if (!exitResult[0]) {

            const saveData = new Result({
                user_id: data.user_id,
                course_id: data.courseId,
                quiz_id: data.quizId,
                userRating: input,
                submitQuiz: true,
                score: totalScore,
                totalScore: totalmark[0].score,
                accuracy: totalScore * 100 / totalmark[0].score,
                userRatingMsg: ratingMsg

            })

            const savedResult = await saveData.save();
            console.log(savedResult);

        }



        const responseData = {

            user_id: data.user_id,
            course_id: data.courseId,
            quiz_id: data.quizId,
            score: totalScore,
            totalScore: totalmark[0].score,
            attempted: totalCount,
            correctAns: totalCorrectCount,
            wrongAns: totalWrongCount,
            userRating: input,
            userRatingMsg: ratingMsg,

        }

        successHandler(200, "Saved data", res, responseData);

    }
    catch (err) {
        console.log(err);
        errorHandler(400, "error", res);

    }
}


// Get the user's already Submitted answer
const getResponse = async (quizId, questionId, res) => {
    try {
        // Fetch only the most recent submitted response data
        const submitedResponseData = await QuizResponse
            .find({ quiz_id: quizId, question_id: questionId })
            .sort({ started_at: -1 }) // Assuming there's a timestamp field to determine the latest response
            .limit(1); // Limiting the result to fetch only one record

        successHandler(200, "Fetch Submitted response data", res, submitedResponseData);
    } catch (err) {
        console.log(err);
        responseHandler(404, "Submitted response data is not found", res);
    }
}




//Fetch the leader board
const leaderBoard = async (courseId, res) => {

    try {

        const topUsers = await Result.find().sort({ accuracy: -1 }).limit(10)//.select('score');


        if (!topUsers || topUsers.length === 0) {
            errorHandler(400, "Results Not Found", res);
            return;

        }

        // const findDetails = await Result.find({ course_id: courseId }).select('user_id');
        const findDetails = await Result.find({ course_id: courseId }).sort({ accuracy: -1 });


        // const findDetails = await Result.find().select('user_id');
        let userDetails = [];

        for (let i = 0; i < Math.min(topUsers.length, findDetails.length); i++) {
            const users = await User.findById(findDetails[i].user_id).select('name');

            if (users) {
                const topTenUser = {
                    name: users.name,
                    accuracy: findDetails[i].accuracy,
                    score: findDetails[i].score || 0, // Ensure score is defined or default to 0
                    totalScore: findDetails[i].totalScore,
                    userRating: findDetails[i].userRating
                };
                userDetails.push(topTenUser);

            }
        }



        successHandler(200, "Fetch top 10 user", res, userDetails);
    } catch (err) {
        console.log(err);
        errorHandler(400, "Error", res);
    }
};


//Fetch the Dashboard details
const dashboard = async (userid, res) => {

    try {

        // Calculate No of available Test

        const noOfAvailableTest = await Course.countDocuments().select('course_name');

        const noOfTestTaken = await Result.countDocuments({ user_id: userid, submitQuiz: true });

        const findScoreDetails = await Result.find({ user_id: userid, submitQuiz: true }).select('score totalScore');

        let total_Score = 0;
        let total_TScore = 0;

        for (const response of findScoreDetails) {

            if (response) {

                total_Score = total_Score + response.score;
                total_TScore = total_TScore + response.totalScore;

            }

        }

        const overallScore = (total_Score / total_TScore) * 100;


        const testCompletion = (noOfTestTaken / noOfAvailableTest) * 100;



        const graphDataDetails = await Result.find({ user_id: userid, submitQuiz: true }).select('course_id score totalScore');

        // Create an array to store results
        const graphResults = [];

        for (const response of graphDataDetails) {
            const question = await Question.findOne({ course_id: response.course_id }).select('course_name');

            // Add options and question_text to the response object
            const resultItem = {
                ...response._doc,  // Copy existing fields from response object
                course_name: question.course_name,
            };

            graphResults.push(resultItem);
        }


        const responseData = {

            user_id: userid,
            avaiableTest: noOfAvailableTest,
            testTaken: noOfTestTaken,
            overAllScore: overallScore,
            testCompletion: testCompletion,
            graphData: graphResults
        }

        successHandler(200, "Dashboard data", res, responseData);

    }
    catch (err) {
        console.log(err);
        errorHandler(400, "error", res);

    }
}


const quizService = {
    savedData,
    savedResponse,
    getResponse,
    reviewQuiz,
    result,
    leaderBoard,
    dashboard

}
export default quizService;