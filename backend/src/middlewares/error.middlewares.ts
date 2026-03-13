import { Request, Response, NextFunction } from "express";

export interface AppError extends Error {
    status?: number
}

export const errorHandler = (error: AppError, request: Request, response: Response, next: NextFunction) => {
    console.error(error)
    response.status(error.status || 500).json({
        type: error.name,
        message: error.message || "Internal Server Error"
    })
}
