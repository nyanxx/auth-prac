import { Request, Response, NextFunction } from "express"
import { createUser, loginUser, updatePassword } from "../services/register.services"

export const register = (request: Request<{}, {}, { email: string, password: string }>, response: Response, next: NextFunction) => {
    // This will create a user in our database
    // what you going to recieve
    // deside, what you can expect 1. json 
    // NOTE: do the function with test first approach
    try {
        const { email, password } = request.body
        const { success, data: user, message } = createUser({ email, password })
        if (success && user) {
            response.status(201).json({
                registrationStatus: {
                    success: true,
                    user: {
                        id: user.id,
                        email: user.email,
                        createdAt: user.createdAt,
                    },
                    message
                }
            })
        } else {
            response.status(404).json({
                registrationStatus: {
                    success: false,
                    message
                }
            })
        }
    } catch (error) {
        next(error)
    }
}

export const login = (request: Request, response: Response, next: NextFunction) => {
    // this will login the user
    // means actually what gonnal happen in here 
    // what are we going to return 
    try {
        const { email, password } = request.body
        const { success, message, data: username } = loginUser({ email, password })
        if (success) {
            response.status(200).json({
                loginStatus: {
                    status: true,
                    message: message,
                    ...username
                }
            })
        } else {
            response.status(401).json({
                loginStatus: {
                    status: false,
                    message: message
                }
            })
        }
    } catch (error) {
        next(error)
    }
}

export const resetPassword = (request: Request, response: Response, next: NextFunction) => {
    // as the name implies
    // going to reset the password
    try {
        const { email, newPassword } = request.body
        const { success, message } = updatePassword({ email, newPassword })
        if (success) {
            // update data should it be status code 200?
            response.status(200).json({
                resetPasswordStatus: {
                    status: true,
                    message: message
                }
            })
        } else {
            response.status(401).json({
                resetPassword: {
                    status: false,
                    message: message
                }
            })
        }
    } catch (error) {
        next(error)
    }
    response.send("resetPassword implementation pending....")
}


export const logout = (request: Request, response: Response, next: NextFunction) => {
    // this will logout the user but how
    // what will it do  exactly?
    response.send("logout implementation pending....")
}

export const refresh = (request: Request, response: Response, next: NextFunction) => {
    // i don't even have any clue about this
    // may be its gonna refresh some token 
    response.send("refresh implementation pending....")
}

export const forgetPassword = (request: Request, response: Response, next: NextFunction) => {
    // as the name implies
    response.send("forgetPassword implementation pending....")
}


export const verifyEmail = (request: Request, response: Response, next: NextFunction) => {
    // Yes this is going to verify but i believe we need a 3rd party system for that
    // then what this gonna do exactly
    response.send("verifyEmail implementation pending....")
}

export const me = (request: Request, response: Response, next: NextFunction) => {
    // May be this is just a dashboard 
    // idk what this iss?
    response.send("me implementation pending....")
}
