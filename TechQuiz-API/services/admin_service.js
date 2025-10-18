import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import mailer from "../mail.js";
import Otp from "../models/ForgotPassword.js"
import responseHandler from "../responseHandler/response_handler.js";
import errorHandler from "../responseHandler/errorHandler.js";
import successHandler from "../responseHandler/successHandler.js";




//verification code
const sendCode = async (verifyDetails, res) => {
    try {
        console.log(verifyDetails);
        const savedUser = await User.findOne({ email: verifyDetails.email });
        console.log(savedUser);


        if (savedUser) {
            return errorHandler(400, "User already exists", res);
        }
        else {
            const verificationCode = Math.floor(100000 + Math.random() * 900000);
            const user = [
                {
                    name: verifyDetails.name,
                    email: verifyDetails.email,
                    password: verifyDetails.password,
                    dob: verifyDetails.dob,
                    role: verifyDetails.role,
                    verificationCode
                }

            ]
            await mailer(verifyDetails.email, verificationCode);
            successHandler(200, "Verification code sent to your Email", res);
        }
    }
    catch (err) {
        console.log(err);
        // errorHandler(400,err, res);
    }
};

//signup
const verifyUser = async (signupDetails, res) => {
    try {
        const savedUser = await User.findOne({ email: signupDetails.email });
        if (savedUser) {
            return errorHandler(400, "User already exists", res);

        } else {
            const user = new User({
                name: signupDetails.name,
                email: signupDetails.email,
                password: signupDetails.password,
                // role: signupDetails.role
            });
            await user.save();

            successHandler(200, 'Registered successfully', res)

        }
    } catch (error) {
        console.log(error, 'error')
        errorHandler(400, 'Server error occurred', res)
    }
}
//signin
const login = async (loginDetails, res) => {
    try {
        const savedUser = await User.findOne({ email: loginDetails.email });
        console.log(savedUser);

        if (!savedUser) {
            errorHandler(400, 'Incorrect Email !!', res)
            return
        }

        const passwordIsValid = bcrypt.compareSync(
            loginDetails.password,
            savedUser.password
        );



        if (!passwordIsValid) {
            errorHandler(400, 'Incorrect password !!', res)
            return
        }

        // const token = jwt.sign({ id: savedUser.email }, {
        //     expiresIn: 3600 // 1 hour
        // });

        const token = jwt.sign({ id: savedUser.email }, process.env.jwt_secret, {
            expiresIn: "180 minutes"
        });

        let response = {
            name: savedUser.name,
            email: savedUser.email,
            phone: savedUser.phone,
            accessToken: token,
        };

        successHandler(200, 'Login successful', res, response)


    } catch (error) {
        console.log(error, 'error')
        errorHandler(400, 'Server error occurred', res)
    }
}
//email send 
const sendOtp = async (email, res) => {
    try {
        const saveduser = await User.findOne({ email: email });
        if (!saveduser) {
            // return res.status(422).send({ error: "Invalid Email" });
            return errorHandler(400, "Invalid Email", res);
        }
        else {
            const otp = Math.floor(100000 + Math.random() * 900000);
            const otpData = new Otp({
                email: email,
                otpCode: otp,
                sendTime: new Date().getTime() / 60000, //miliseconds to minute
                verified: false,
            })
            await mailer(email, otp);
            const otpRes = await otpData.save();
            console.log(otpRes);
            // res.status(200).send("Otp sent successfully, Please check your Email Id");
            successHandler(200, "Otp sent successfully, Please check your Email Id", null, res);
        }
    } catch (err) {
        console.log(err);
        errorHandler(400, "Otp sent successfully, Please check your Email Id", res);

    }

};
//
const resetPassword = async (data, res) => {
    try {
        const findCode = await Otp.findOne({ email: data.email, otpCode: data.code });
        if (findCode) {
            let currTime = new Date().getTime() / 1000; //miliseconds to seconds
            let currTimeMinute = currTime / 60; //seconds to minute
            let diffTime = currTimeMinute - findCode.sendTime;
            if (diffTime > 10) {
                responseHandler(res, 403, "Otp expired", res);
            } else {

                const otpVerify = await Otp.findOneAndUpdate({ email: data.email }, { verified: true });
                console.log(otpVerify);
                const user = await User.findOneAndUpdate({ email: data.email }, { password: data.newPassword });
                user.password = data.newPassword;
                await user.save();
                successHandler(200, "Reset password successfuly", res);

            }
        } else {
            errorHandler(400, "Otp is not verified. Please enter a valid Otp", res);

        }
    } catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);

    }
}


const adminService = {
    sendCode,
    verifyUser,
    login,
    sendOtp,
    resetPassword
};
export default adminService;