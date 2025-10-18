import mongoose from "mongoose";
import bcrypt from "bcrypt";


const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        // unique: true
    },
    password: {
        type: String,
        required: true,
        minlength: [8, "Minimum password length is eight characters"]

    },
    dob: {
        type: String,
    },
    role: {
        type: String,
        default: "USER",
    },

    verified: {
        type: Boolean,
        default: false,
    },

    phone: {
        type: Number
    },

    postalCode: {
        type: Number
    },

    country: {
        type: String,
        default: "India",
    },

    city: {
        type: String,
    },

    profilePic: {
        type: String,
        default: "",
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});
userSchema.pre('save', async function (next) {
    const user = this;
    console.log("Just before saving & before hashing ", user.password);
    if (!user.isModified('password')) {
        console.log("Ok");
        return next();
    }
    user.password = await bcrypt.hash(user.password, 8);
    console.log("Just before saving & after hashing ", user.password)
    next();
})
const User = mongoose.model("User", userSchema);
export default User;