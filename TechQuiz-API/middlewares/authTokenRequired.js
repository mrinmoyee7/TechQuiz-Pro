import dotenv from "dotenv";
dotenv.config();
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import errorHandler from "../responseHandler/errorHandler.js";



const verifyToken = (req, res, next) => {
    try {
        let token = req.headers["x-access-token"];

        if (!token || token == null || token.trim() == "") {
            errorHandler(403, 'Invalid token. Authentication failed.', res)
            return
        }


        // console.log(token);
        jwt.verify(token, process.env.jwt_secret, (err, decoded) => {

            if (err) {
                errorHandler(400, 'Unauthorised.', res)
                return
            }
            req.username = decoded.id;
            console.log(req.username);
            User.find({ email: req.username }).then(userData => {

                req.userDetails = userData;
                next();

            })

        });
    } catch (error) {
        console.log(error, 'error')
        errorHandler(500, 'Server error occurred', res)
    }


};
const authTokenRequired = {
    verifyToken
}
export default authTokenRequired;
