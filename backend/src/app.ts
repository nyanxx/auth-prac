import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser";
import { Application, Request, Response } from "express";
import { errorHandler } from "./middlewares/error.middlewares";
import authRouter from "./routes/auth.routes";

const app: Application = express()

app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))
app.use(cookieParser())

// Route
app.use('/auth', authRouter)

app.use(errorHandler);

app.use((request: Request, response: Response) => {
    response.status(404).json({ message: "No endpoint found!" })
});

export default app;
