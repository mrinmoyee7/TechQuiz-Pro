
import mongoose from "mongoose";
const quizSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        // required: true
    },
    course_id: {
        type: mongoose.Types.ObjectId,
        ref: "Course",
        required: true

    },
    created_at: {
        type: Date,
        default: new Date(),//Date.now()

    },
    maxtime: {
        type: Number,
        required: true
    },
    score: {
        type: Number,
        default: 0

    },


})
const Quiz = mongoose.model("QuizAttempt", quizSchema);
export default Quiz;
