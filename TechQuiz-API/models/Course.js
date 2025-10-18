import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
    course_name: {
        type: String,

    },
    category_id: {
        type: mongoose.Types.ObjectId,
        ref: "Category",

    },
    category_name: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }

})
const Course = mongoose.model("Course", courseSchema);
export default Course;