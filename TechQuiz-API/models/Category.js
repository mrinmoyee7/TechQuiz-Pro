import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({

    category_name: {
        type: String,
        required: true

    },
    createdAt: {
        type: Date,
        default: Date.now
    }

})
const Category = mongoose.model("Category", categorySchema, "Category");
export default Category;