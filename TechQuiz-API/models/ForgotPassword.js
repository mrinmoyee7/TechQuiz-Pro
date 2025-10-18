import mongoose from "mongoose";
const otpSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        // unique: true
    },
    otpCode: {
        type: Number,
        default: '',
    },
    sendTime: {
        type: Number
    },
    verified: {
        type: Boolean,
        default: false,
    },
    createdAt: {
        type: Date,
        required: true,
        default: Date.now,
        expires: 3600
    },
})
const Otp = mongoose.model("Otp", otpSchema);
export default Otp;