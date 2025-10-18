
import mongoose from "mongoose";
const resultSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        required: true
    },
    course_id: {
        type: mongoose.Types.ObjectId,
        ref: "Course",
        required: true

    },
    quiz_id: {
        type: mongoose.Types.ObjectId,
        ref: "Quiz",
        required: true
    },
    score: {
        type: Number
    },
    submitQuiz: {
        type: Boolean
    },
    totalScore: {
        type: Number
    },
    accuracy: {
        type: Number
    },
    userRating: {
        type: Number
    },
    userRatingMsg: {
        type: String
    }
})
const Result = mongoose.model("Result", resultSchema);
export default Result;
