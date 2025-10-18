import express from "express";
const router = express.Router();
import controller from "../controller/admin_controller.js";


router.post('/admin/verify', controller.verify);
router.post('/admin/signup', controller.signup);
router.post('/admin/signIn', controller.signIn);
router.post('/admin/emailSend', controller.emailSend);
router.post('/admin/resetPassword', controller.resetPassword);

export default router;
