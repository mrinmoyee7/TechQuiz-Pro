import express from "express";
import dotenv from "dotenv";
import cors from 'cors';



dotenv.config();
const port = process.env.PORT;

const app = express();
import bodyParser from "body-parser"

import "./db.js";
import "./models/User.js";
import "./models/ForgotPassword.js";
import "./models/Question.js";


import userRoutes from "./routes/user_routes.js";
import questionRoutes from "./routes/question_routes.js";
import requiredToken from "./middlewares/authTokenRequired.js";
import courseRoute from "./routes/course_routes.js";
import adminRoute from "./routes/admin_routes.js";
import quizRoutes from "./routes/quiz_route.js";
import User from "./models/User.js";

app.use(cors());
app.use(bodyParser.json());
app.use('/api', userRoutes);
app.use('/api', questionRoutes);
app.use('/api', courseRoute);
app.use('/api', adminRoute);
app.use('/api', quizRoutes);


app.get('/', requiredToken.verifyToken, (req, res) => {
    successHandler(200, "Fetch user data", res);
})

app.listen(port, () => {
    console.log(`Listening on port ${port}`);
})

