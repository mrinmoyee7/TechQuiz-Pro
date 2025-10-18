import Course from "../models/Course.js";
import Category from "../models/Category.js";
import Result from "../models/Result.js";
import responseHandler from "../responseHandler/response_handler.js";
import errorHandler from "../responseHandler/errorHandler.js";
import successHandler from "../responseHandler/successHandler.js";

const savedCourse = async (courseDetails, res) => {
    console.log(courseDetails.category_id);
    try {
        const category = await Category.findOne({ _id: courseDetails.category_id });
        console.log(category, "category");

        if (category.category_name !== courseDetails.category_name) {
            throw "Enter a valid category"
        } else {
            const course = new Course({
                course_name: courseDetails.course_name,
                category_id: courseDetails.category_id,
                category_name: courseDetails.category_name,
            })
            const Cdata = await course.save();
            console.log(Cdata);
            successHandler(200, "Course name saved successfully", res);
        }
    } catch (err) {
        console.log(err);
        errorHandler(400, err, res);

    }

}
const savedCategory = async (category, res) => {
    try {
        const categoryData = new Category({
            category_name: category.category_name
        });
        const saved_data = await categoryData.save();
        successHandler(200, "Category saved successfully", res);
    } catch (err) {
        console.log(err);
        errorHandler(400, "Server Error occurred", res);
    }

}


const category_list = async (fetchData, res) => {
    try {
        // Fetch all categories
        const cate_goryList = await Category.find();

        // Loop through each category and populate the totalCourse field
        for (const category of cate_goryList) {
            // Count the number of courses for the current category
            const totalCourse = await Course.countDocuments({ category_id: category._id });

            // Add the totalCourse field to the category object
            category.totalCourse = totalCourse;
        }
        const responseData = cate_goryList.map(category => ({
            _id: category._id,
            category_name: category.category_name,
            totalCourse: category.totalCourse,
            __v: category.__v
        }));

        successHandler(200, "Fetch the Category List", res, responseData);

    } catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);
    }
}


const allcourses_list = async (res) => {
    try {

        const course = await Course.find().select('course_name createdAt category_name');

        successHandler(200, "Fetch all the Courses List", res, course);


    } catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);

    }
}


const course_list = async (id, userID, res) => {

    try {

        const courses = await Course.find({ category_id: id }).select('course_name createdAt category_name');


        for (const course of courses) {
            const existResult = await Result.findOne({ course_id: course._id, user_id: userID }); // Include both course_id and user_id in the query

            if (existResult) {
                course.alreadyAttempt = true;
                course.quiz_id = existResult.quiz_id;
            } else {
                course.alreadyAttempt = false;
            }


        }

        const responseData = courses.map(course => ({
            _id: course._id,
            course_name: course.course_name,
            createdAt: course.createdAt,
            quiz_id: course.quiz_id,
            alreadyAttempt: course.alreadyAttempt,
            category_name: course.category_name
        }));

        successHandler(200, "Fetch the Course List", res, responseData);


    } catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);

    }
}



const courseService = {
    savedCourse,
    savedCategory,
    category_list,
    allcourses_list,
    course_list
}
export default courseService;