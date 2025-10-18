import mongoose from "mongoose";
const questionSchema = new mongoose.Schema({
    course_id: {
        type: mongoose.Types.ObjectId,
        ref: "Course",
        required: true
    },
    course_name: {
        type: String,
        required: true
    },
    question_text: {
        type: String,
        required: true
    },
    options: {
        type: [String],
        required: true
    },
    correct_answer: {
        type: String,
        required: true
    },
    difficulty_level: {
        type: Number,
        enum: [1, 2, 3],
        required: true

    },
    createdAt: {
        type: Date,
        default: Date.now
    }

})
const Question = mongoose.model("Question", questionSchema);
export default Question;