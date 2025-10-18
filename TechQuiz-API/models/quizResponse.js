import mongoose from "mongoose";
const mongooseSchema =  mongoose.Schema;
const quizResponseSchema = new mongooseSchema ({
    quiz_id: {
        type: mongoose.Types.ObjectId,
        ref: "Quiz",
        required: true,

    },
    user_id: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        required: true,
    },
    question_id: {
        type: mongoose.Types.ObjectId,
        ref: "Question",
        required: true,

    },
    chosen_answer: {
        type:String,
    },
    correct_answer: {
        type:String,
    },
    skipped_question: {
        type: Boolean,
        default:0,
    },
    started_at: {
        type: Date,
        default: Date.now(),
    }


})
const Quiz_response = mongoose.model("QuizResponse", quizResponseSchema);
export default Quiz_response;
