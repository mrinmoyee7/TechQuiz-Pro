import dotenv from "dotenv";
dotenv.config();
import userValidation from "../library/userValidation.js";
import adminService from "../services/admin_service.js";


const verify = (req, res) => {
    try {
        console.log('sent by client-', req.body);
        const verifyDetails = {
            name: req.body.name,
            email: req.body.email,
            password: req.body.password,
            dob: req.body.dob,
            role: req.body.role,
            confirmPassword: req.body.confirmPassword
        }
        const validated = userValidation.adminSignUpValidation(verifyDetails, res);
        console.log(validated)

        if (validated) {
            adminService.sendCode(verifyDetails, res);
        }
    } catch (error) {
        console.log(error);

    }
};

const signup = (req, res) => {
    try {
        console.log('sent by client-', req.body);
        const signupDetails = {
            name: req.body.name,
            email: req.body.email,
            password: req.body.password,
            role: req.body.role,
            confirmPassword: req.body.confirmPassword
        }

        const validated = userValidation.adminSignUpValidation(signupDetails, res);
        console.log(validated, "validated");
        if (validated) {
            adminService.verifyUser(signupDetails, res)
        }
    } catch (error) {
        console.log(error);
    }
}

//signIn
const signIn = (req, res) => {
    // console.log(req.body);
    try {
        const loginDetails = {
            email: req.body.email,
            password: req.body.password,
        }
        // const validated = userValidation.adminSignInValidation(loginDetails, res);
        // if (validated) {
        //     adminService.login(loginDetails, res);
        // }

        adminService.login(loginDetails, res);

    } catch (err) {
        console.log(err);
    }
};
//email send
const emailSend = async (req, res) => {
    try {
        const email = req.body.email;
        const validated = userValidation.emailValidation(email, res);

        if (validated) {
            await adminService.sendOtp(email, res);
        }
    }
    catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);
    }

}
// changed password
const resetPassword = async (req, res) => {
    try {
        const data = {
            email: req.body.email,
            code: req.body.code,
            newPassword: req.body.newPassword,
            confirmPassword: req.body.confirmPassword
        }

        const validated = userValidation.resetPassValidation(data.email, data.newPassword, data.confirmPassword, res);
        if (validated) {
            await adminService.resetPassword(data, res);

        }
    }
    catch (err) {
        console.log(err);
    }
};




const controller = {
    verify,
    signup,
    signIn,
    emailSend,
    resetPassword
}
export default controller
