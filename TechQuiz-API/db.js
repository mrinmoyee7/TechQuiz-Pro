// DB connection
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

mongoose.connect(process.env.mongo_URL).then(
    () => {
        console.log('Connected to database');
    }

)
    .catch((err) => {
        console.log(`could not connect to database${err}`);
    })