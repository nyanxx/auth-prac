import express from "express"
import cors from "cors"
import { Application, Request, Response } from "express";
import { errorHandler } from "./middlewares/error.middlewares";
import itemsRouter from "./routes/items.routes";
import authRouter from "./routes/auth.routes";

const app: Application = express()

app.use(express.json());
app.use(cors())

// Route
app.use('/auth', authRouter)
app.use('/api/items', itemsRouter);

app.use(errorHandler);

app.use((request: Request, response: Response) => {
    response.status(404).json({ message: "No endpoint found!" })
});

export default app;
