import express from "express";
const router = express.Router();
import controller from "../controller/user_controller.js";
import authTokenRequired from "../middlewares/authTokenRequired.js";
import upload from "../middlewares/upload.js";
import config from "../config.js";




router.post('/signup', controller.signup);
router.post('/signIn', controller.login);
router.post('/forgotPassword', controller.forgotPassword);
router.post('/verify', controller.verify);
router.post('/resetPassword', controller.resetPassword);
router.get('/profile', [authTokenRequired.verifyToken, controller.profileData]);
router.patch('/update-profile', [authTokenRequired.verifyToken, controller.updateProfileData]);
router.patch('/update-profile-pic', [authTokenRequired.verifyToken, upload(config.angularProjectPath).single('profilePic'), controller.updateProfilePic]);
router.get('/refresh_token', [authTokenRequired.verifyToken, controller.refreshToken]);

router.post('/return/signup', controller.test);
router.post('/resendOtp', controller.resendOtp);

export default router;