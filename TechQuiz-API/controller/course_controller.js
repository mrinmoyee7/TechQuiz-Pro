import responseHandler from "../responseHandler/response_handler.js";
import courseService from "../services/course_service.js";
import userService from "../services/user_service.js";
// import Category from "../models/Category.js";
import errorHandler from "../responseHandler/errorHandler.js";
import successHandler from "../responseHandler/successHandler.js";

//create a courses list
const course = (req, res) => {
    try {
        const user_details = req.userDetails;
        console.log(user_details);
        const courseDetails = {
            course_name: req.body.course_name,
            category_id: req.body.category_id,
            category_name: req.body.category_name

        }


        if (user_details[0].role == "ADMIN") {
            courseService.savedCourse(courseDetails, res);

        } else {
            errorHandler(400, "Invalid Token.Please enter a valid token", res);
        }
    }
    catch (err) {
        console.log(err);
        // errorHandler(400, err, res);
    }
}

//create a category list
const addCategory = (req, res) => {
    try {
        const user_details = req.userDetails;
        console.log(user_details);

        const category = {
            category_name: req.body.category_name
        }

        if (user_details[0].role == "ADMIN") {
            courseService.savedCategory(category, res);
        } else {
            errorHandler(400, "Invalid Token.Please enter a valid token", res);
        }
    }
    catch (err) {
        console.log(err);
    }
}

//fetch the category list
const categoryList = (req, res) => {
    try {
        const user_details = req.userDetails;
        console.log(user_details);
        const userID = user_details._id;
        console.log(userID);

        let fetchData = {};
        const validUser = userService.getUserById(userID, res);

        if (validUser) {
            courseService.category_list(fetchData, res)
        }

    }
    catch (err) {
        console.log(err);
    }
}

//fetch all the courses list
const allCourseList = async (req, res) => {
    try {
        const user_details = req.userDetails;
        console.log(user_details);
        const userID = user_details._id;
        console.log(userID);

        const validUser = userService.getUserById(userID, res);
        if (validUser) {
            courseService.allcourses_list(res);
        }
    }
    catch (err) {
        console.log(err);
    }
};


//fetch the courses list
const courseList = async (req, res) => {
    try {
        const user_details = req.userDetails;
        console.log(user_details);
        const userID = user_details[0]._id;
        // console.log(userID);

        const id = req.params.categoryId;

        const validUser = userService.getUserById(userID, res);
        if (validUser) {
            courseService.course_list(id, userID, res);
        }
    }
    catch (err) {
        console.log(err);
    }
};
const controller = {
    course,
    addCategory,
    categoryList,
    allCourseList,
    courseList,

}
export default controller;