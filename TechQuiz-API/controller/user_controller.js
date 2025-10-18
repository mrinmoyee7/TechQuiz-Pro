import dotenv from "dotenv";
dotenv.config();
import userValidation from "../library/userValidation.js";
import userService from "../services/user_service.js";
import errorHandler from "../responseHandler/errorHandler.js";
import successHandler from "../responseHandler/successHandler.js";
import { formatFilePath } from "../middlewares/upload.js";



//Send to Email Verification code for role of user
const verify = (req, res) => {

    try {
        console.log('sent by client-', req.body);
        const verifyDetails = {
            email: req.body.email,
            otpCode: req.body.otpCode,
        }
        const validated = userValidation.emailValidation(verifyDetails.email, res);
        if (validated) {
            userService.verifyCode(verifyDetails, res);
        }
    }
    catch (error) {
        console.log(error);
    }
}

// User signup
const signup = (req, res) => {
    try {

        const signupDetails = {
            name: req.body.name,
            email: req.body.email,
            password: req.body.password,
            confirmPassword: req.body.confirmPassword
        };
        // add validations for fields
        const validated = userValidation.signUpValidation(signupDetails, res);
        console.log(validated, "validated");
        // Call SignUp
        if (validated) {
            userService.registerUser(signupDetails, res)
        }

    } catch (err) {
        console.log(err);
        errorHandler(400, "error in signup", res);
    }
}
//User login
const login = (req, res) => {
    try {

        const loginDetails = {
            email: req.body.email,
            password: req.body.password,
        }

        userService.login(loginDetails, res);

    }
    catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);
    }


}
//resend otp 
const resendOtp = (req, res) => {
    try {
        const email = req.body.email;
        const validated = userValidation.emailValidation(email, res);

        if (validated) {
            userService.resendOtp(email, res);
        }

    } catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);
    }

}
//send otp
const forgotPassword = async (req, res) => {
    try {
        const email = req.body.email;
        const validated = userValidation.emailValidation(email, res);

        if (validated) {
            await userService.sendOtp(email, res);
        }
    }
    catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);
    }

}

//fetch the profile data
const profileData = (req, res) => {
    try {
        const user_details = req.userDetails;
        console.log(user_details);
        const userID = user_details[0]._id;
        console.log(userID);


        const validUser = userService.getUserById(userID, res);

        if (validUser) {
            userService.profile_data(userID, res)
        }

    }
    catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);
    }

}

//Update the profile data
const updateProfileData = (req, res) => {
    try {
        const user_details = req.userDetails;
        console.log(user_details);
        const userID = user_details[0]._id;
        console.log(userID);
        const updateData = {

            name: req.body.firstName + " " + req.body.lastName,
            phone: req.body.phone,
            dob: req.body.dob,
            city: req.body.city,
            country: req.body.country,
            postalCode: req.body.postalCode

        }


        const validUser = userService.getUserById(userID, res);

        if (validUser) {
            userService.update_Profiledata(userID, updateData, res)
        }

    }
    catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);
    }

}

//Update the profile Picture
const updateProfilePic = (req, res) => {
    try {
        const user_details = req.userDetails;
        console.log(user_details);
        const userID = user_details[0]._id;
        const validUser = userService.getUserById(userID, res);

        const uploadData = {};

        if (req.file.path) {
            // Format file path before storing in the database
            uploadData['profilePic'] = formatFilePath(req.file.path);
        }



        if (validUser) {
            userService.update_Profile_pic(userID, uploadData, res)
        }

    }
    catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);
    }

}

// get refresh the token
const refreshToken = (req, res) => {
    try {

        const user_details = req.userDetails;
        console.log(user_details);
        const emailID = user_details[0].email;
        userService.getRefreshToken(emailID, res)
    } catch (error) {
        errorHandler(400, error, res)
    }
};

// changed password
const resetPassword = async (req, res) => {

    try {

        const data = {

            email: req.body.email,
            newPassword: req.body.newPassword,
            confirmPassword: req.body.confirmPassword

        }
        const validated = userValidation.resetPassValidation(data, res);

        if (validated) {
            await userService.reset_Password(data, res);

        }

    }
    catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);
    }

};
//signup return userDetails
const test = async (req, res) => {
    try {
        console.log('sent by client-', req.body);
        const signupDetails = {
            name: req.body.name,
            email: req.body.email,
            password: req.body.password,
            dob: req.body.dob,
            confirmPassword: req.body.confirmPassword
        };
        const validated = userValidation.signUpValidation(signupDetails, res);
        console.log(validated, "validated");

        if (validated) {
            const data = await userService.verifyUser1(signupDetails, res);
            console.log(data);
            successHandler(200, "User registered successfully", data, res);
        }

    } catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);
    }
}




const controller = {
    verify,
    signup,
    login,
    forgotPassword,
    resetPassword,
    profileData,
    updateProfileData,
    updateProfilePic,
    refreshToken,
    test,
    resendOtp
}
export default controller;


