
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import Otp from "../models/ForgotPassword.js"
import mailer from "../mail.js";
import errorHandler from "../responseHandler/errorHandler.js";
import successHandler from "../responseHandler/successHandler.js";
import multer from 'multer';



//verification Code
const verifyCode = async (verifyDetails, res) => {


    try {
        console.log(verifyDetails, "verifyDetails");
        const savedUser = await User.findOne({ email: verifyDetails.email });
        const savedOtp = await Otp.findOne({ email: verifyDetails.email, otpCode: verifyDetails.otpCode });


        if (savedOtp) {
            let currTime = new Date().getTime() / 1000; //milliseconds to seconds
            let currTimeMinute = currTime / 60; //seconds to minute
            let diffTime = currTimeMinute - savedOtp.sendTime;
            //Otp is valid for 10 minutes
            if (diffTime > 10) {
                return errorHandler(400, "OTP expired", res);
            }
            else {
                savedUser.verified = true;
                await savedUser.save();
                await savedOtp.save()
                successHandler(200, "Successfully Verified ", res);
            }
        } else {
            errorHandler(400, "Invalid OTP", res);
        }

    } catch (err) {
        console.log(err);
        errorHandler(400, " Server error occurred ", res);
    }
};

//signup
const registerUser = async (signupDetails, res) => {

    try {
        const savedUser = await User.findOne({ email: signupDetails.email });

        if (savedUser) {
            errorHandler(400, "User already exists", res);

        } else {

            const user = new User({
                name: signupDetails.name,
                email: signupDetails.email,
                password: signupDetails.password,
                verified: false,
                createdAt: new Date().getTime() / 60000,
            });
            await user.save();
            successHandler(200, 'Registered successfully', res)
        }
    } catch (error) {
        // console.log(error, 'error')
        errorHandler(400, 'Server error occurred', res)
    }
};
//
const registerUser1 = async (signupDetails, res) => {
    console.log(signupDetails);
    try {
        const savedUser = await User.findOne({ email: signupDetails.email });

        if (savedUser) {
            return errorHandler(400, "User already exists", res);

        } else {
            const user = new User({
                name: signupDetails.name,
                email: signupDetails.email,
                dob: signupDetails.dob,
                password: signupDetails.password,

            });
            if (user.password != signupDetails.con_Password) {
                errorHandler(400, "Password mismatch !!", res);
            } else {
                user.password = signupDetails.con_Password;
                await user.save();
                return user
            }
        }
    }
    catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);

    }
};


//login
const login = async (loginDetails, res) => {
    try {
        //User must be verified with the login details before they can logged in 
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

        const token = jwt.sign({ id: savedUser.email }, process.env.jwt_secret, {
            expiresIn: "60 minutes"
        });

        let response = {
            name: savedUser.name,
            email: savedUser.email,
            phone: savedUser.phone,
            profilePic: savedUser.profilePic,
            accessToken: token,
        };

        successHandler(200, 'Login successful', res, response)

    }
    catch (err) {
        console.log(err);
    }

};

//resend otp:
const resendOtp = async (email, res) => {
    try {
        const savedUser = await User.findOne({ email: email });
        console.log(savedUser, "savedUser");
        if (savedUser) {
            const sendOtpTime = await Otp.findOne({ email: email });
            console.log(sendOtpTime, "old");
            const checkTime = sendOtpTime.sendTime;
            const currTimeSec = new Date().getTime() / 1000; //ms to seconds
            const currTime = currTimeSec / 60;  //seconds to minute
            const diffCheck = currTime - checkTime
            if (diffCheck > 5 && sendOtpTime.verified == false) {
                const generateCode = Math.floor(100000 + Math.random() * 900000);
                const code = await Otp.findOneAndUpdate({ email: email }, { otpCode: generateCode, sendTime: currTimeSec });
                await code.save();
                const sentMail = await mailer(email, code.otpCode);
                console.log(code, "updated");
                if (sentMail) {
                    successHandler(200, "Resend OTP successfully", code, res);
                }
            } else {
                console.log("OTP was sent 5 minutes ago, so we cannot resend  OTP.")
                return errorHandler(400, "OTP was sent 5 minutes ago, so we cannot resend OTP", res);
            }
        } else {
            return errorHandler(400, "Invalid Email", res);
        }
    }
    catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);
    }
}

//sendOtp
// Otp is generated and  email is sent 
const sendOtp = async (email, res) => {
    try {

        const savedUser = await User.findOne({ email: email });
        console.log(savedUser, "savedUser");
        if (!savedUser) {
            return errorHandler(400, "Email not exist", res);
        } else {
            const existingOtp = await Otp.findOne({
                email: email,
                sendTime: { $gte: new Date().getTime() - 5 * 60000 }
            });
            console.log(existingOtp, "existingOtp")
            if (existingOtp) {
                return errorHandler(400, "Please try again after some times", res);
            } else {
                const otp = Math.floor(100000 + Math.random() * 900000);
                const otpData = new Otp({
                    email: email,
                    otpCode: otp,
                    sendTime: new Date().getTime(),//60000
                    verified: false,
                })
                const sentMail = await mailer(email, otp);
                if (sentMail) {
                    const otpRes = await otpData.save();
                    console.log(otpRes, "otpRes");
                    successHandler(200, "OTP sent on mail", res);
                }
            }
        }
    }
    catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);
    }
}

//fetch User Profile data

const profile_data = async (id, res) => {
    try {

        const profileData = await User.find({ _id: id }).select('_id name email country dob phone postalCode city profilePic');

        successHandler(200, "Fetch the User Profile Data", res, profileData[0]);


    } catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);

    }
}

//Update User Profile data

const update_Profiledata = async (id, updateData, res) => {
    try {

        const updatedProfileData = await User.findByIdAndUpdate({ _id: id }, updateData, { new: true });

        successHandler(200, "Profile Data Updated Successfully", res, updatedProfileData[0]);


    } catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);

    }
}

//Update User Profile Picture

const update_Profile_pic = async (id, uploadData, res) => {
    try {
        // Update user's profile picture in the database
        const updatedProfileData = await User.findByIdAndUpdate({ _id: id }, uploadData);

        // Send response with updated profile data
        successHandler(200, 'Updated Successfully', res, updatedProfileData);



    } catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);

    }
}

//Refresh User Profile
const getRefreshToken = async (email, res) => {
    try {
        const profileData = await User.find({ email: email }).select('_id name email phone profilePic ');

        const token = jwt.sign({ id: profileData[0].email }, process.env.jwt_secret, {
            expiresIn: "60 minutes"
        });

        let response = {
            name: profileData[0].name,
            email: profileData[0].email,
            phone: profileData[0].phone,
            profilePic: profileData[0].profilePic,
            accessToken: token,
        };

        successHandler(200, 'Refresh', res, response)
    } catch (error) {
        errorHandler(500, 'Server error occurred', res)
    }
};




//It is used for changing the password 
const reset_Password = async (data, res) => {
    try {

        const user = await User.findOneAndUpdate({ email: data.email }, { password: data.newPassword });
        user.password = data.newPassword;
        await user.save();
        successHandler(200, "Reset-Password Successfully", res);

    }
    catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);

    }
}
//find the user by id
const getUserById = async (userID, res) => {
    try {
        const user = await User.find({ _id: userID });
        if (!user) {
            return errorHandler(400, "User is not found.must be logged in user", res);
        }
    } catch (err) {
        console.log(err);
        errorHandler(400, "Server error occurred", res);

    }
}


const userService = {
    registerUser,
    registerUser1,
    verifyCode,
    login,
    profile_data,
    update_Profiledata,
    update_Profile_pic,
    resendOtp,
    sendOtp,
    reset_Password,
    getRefreshToken,
    getUserById,
};
export default userService;