import express from "express";
import connectDB from "./db/db.js";
import dotenv from "dotenv";
dotenv.config();

import cors from "cors"

const app = express();
const port = process.env.PORT;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
    cors({
        origin: ["http://localhost:5173"],
        credentials: true,
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);
import userRouter from './routes/user.js'

app.use('/users',userRouter)


app.listen(port, () => {
    connectDB();
    console.log(`Server is running on port ${port}`);
  });