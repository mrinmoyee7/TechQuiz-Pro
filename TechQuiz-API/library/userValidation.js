import validators from "../library/validation.js";
import errorHandler from "../responseHandler/errorHandler.js";
import successHandler from "../responseHandler/successHandler.js";

// signup validation for user
const signUpValidation = (payloadData, res) => {

    try {
        let validated = false
        validators.validStringData('Full Name', payloadData.name)
        validators.validEmail('Email', payloadData.email)
        validators.validNewPassword('Password', payloadData.password)
        validators.validConfirmPassword(payloadData.password, payloadData.confirmPassword)

        return validated = true

    } catch (err) {
        errorHandler(400, err, res);
        return false
    }
};

// login validation for user
const loginValidation = (loginDetails, res) => {
    try {
        if (!loginDetails.email || !loginDetails.password) {
            return errorHandler(400, "Please add email and password", res);
        }
        validators.validEmail(loginDetails.email);

        validators.validPassword(loginDetails.password);
        return true;

    } catch (err) {
        console.log(err);
        errorHandler(400, "Server error occure", res);
    }
}

// email validation for User
const emailValidation = (email, res) => {
    try {
        validators.validEmail('Email', email);
        return true
    } catch (err) {
        console.log(err);
        errorHandler(400, err, res);
    }
};

//reset Password Validation
const resetPassValidation = (payloadData, res) => {
    try {

        validators.validPassword('Password', payloadData.newPassword)
        validators.validConfirmPassword(payloadData.newPassword, payloadData.confirmPassword)
        return true
    }
    catch (err) {
        console.log(err);
        errorHandler(400, err, res);
    }
};

//SignUp Validation for admin
const adminSignUpValidation = (validationField, res) => {

    try {
        if (!validationField.name || !validationField.email || !validationField.password || !validationField.confirmPassword) {
            return errorHandler(400, "Please fill all the fields", res);

        }
        validators.CapitalSmallNumberAllowed(validationField.name);

        validators.validEmail(validationField.email);

        validators.validNewPassword(validationField.password);

        validators.validConfirmPassword(validationField.password, validationField.confirmPassword);

        validators.validRole(validationField.role);
        return true
    }
    catch (err) {
        console.log(err);
        errorHandler(400, "Server error occure", res);
    }
};

// login validation for user
const adminSignInValidation = (loginDetails, res) => {
    try {
        if (!loginDetails.email || !loginDetails.password) {
            return errorHandler(400, "Please add email and password", res);
        }
        validators.validEmail(loginDetails.email);

        validators.validPassword(loginDetails.password);
        return true;

    } catch (err) {
        console.log(err);
        errorHandler(400, "Server error occure", res);
    }
}


const userValidation = {
    signUpValidation,
    loginValidation,
    emailValidation,
    resetPassValidation,
    adminSignUpValidation,
    adminSignInValidation,
}
export default userValidation;



