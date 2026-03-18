import { Request, Response, NextFunction } from "express"
import { createUser, generateAccessToken, generateRefreshToken, getDecodedPayloadFromJWT, getMyData, loginUser, updatePassword, verifyJWT, verifyToken } from "../services/auth.services"
import config from "../config/config"
import { PayloadError } from "../errors"
import { validateInput } from "../utils"

export const register = (request: Request<{}, {}, { email: string, password: string }>, response: Response, next: NextFunction) => {
    try {
        const { email, password } = request.body
        if (!validateInput(email, "email") || !validateInput(password, "password")) {
            // 422 or 400
            return response.status(400).json({
                registrationStatus: {
                    success: false,
                    message: "Your request is invalid; fix the format and try again."
                }
            })
        }

        const { success, data: user, message } = createUser({ email, password })
        if (!success || !user) {
            return response.status(409).json({
                registrationStatus: {
                    success: false,
                    message
                }
            })
        }
        return response.status(201).json({
            registrationStatus: {
                success: true,
                user: {
                    // id: user.id,
                    email: user.email,
                    // createdAt: user.createdAt,
                },
                message
            }
        })
    } catch (error) {
        next(error)
    }
}

export const login = (request: Request, response: Response, next: NextFunction) => {
    try {
        const { email, password } = request.body
        if (!validateInput(email, "email") || !validateInput(password, "password")) {
            // 422 or 400
            return response.status(400).json({
                registrationStatus: {
                    success: false,
                    message: "Your request is invalid; fix the format and try again."
                }
            })
        }

        const { success, message, data: userData } = loginUser({ email, password })
        if (!success || !userData) {
            return response.status(401).json({
                loginStatus: {
                    status: false,
                    message: message
                }
            })
            // !userData && console.error("LoginError: userData is undefined!")
        }

        const userRefreshToken = generateRefreshToken(userData.id)
        const userAccessToken = generateAccessToken(userData.id)

        response.cookie("refreshToken", userRefreshToken, {
            httpOnly: true,
            secure: config.isDevEnv ? false : true,
            sameSite: config.isDevEnv ? "lax" : "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: "/"
        })

        response.status(200).json({
            loginStatus: {
                status: true,
                message: message,
                data: { username: userData.username, userAccessToken }
                // ...userdata
            }
        })
    } catch (error) {
        next(error)
    }
}

export const resetPassword = (request: Request, response: Response, next: NextFunction) => {
    try {
        const { email, newPassword } = request.body
        if (!validateInput(email, "email") || !validateInput(newPassword, "password")) {
            // 422 or 400
            return response.status(400).json({
                registrationStatus: {
                    success: false,
                    message: "Your request is invalid; fix the format and try again."
                }
            })
        }
        const { success, message } = updatePassword({ email, newPassword })
        if (!success) {
            response.status(401).json({
                resetPassword: {
                    status: false,
                    message: message
                }
            })
            return
        }
        response.status(200).json({
            resetPasswordStatus: {
                status: true,
                message: message
            }
        })
    } catch (error) {
        next(error)
    }
}

export const logout = (request: Request, response: Response, next: NextFunction) => {
    try {
        const refreshToken = request.cookies?.refreshToken;
        if (!refreshToken) {
            return response.status(401).json({ message: "No refresh token found" });
        }
        response.clearCookie("refreshToken", {
            path: "/",
            secure: config.isDevEnv ? false : true,
            sameSite: config.isDevEnv ? "lax" : "strict",
            httpOnly: true
        });
        response.status(200).json({ message: "Logged out successfully" });
    } catch (error) {
        next(error)
    }
}

export const refresh = (request: Request, response: Response, next: NextFunction) => {
    try {
        const refreshToken = request.cookies.refreshToken as string
        if (!refreshToken || !verifyToken(refreshToken)) {
            response.status(401).json({ error: "Unauthorized" })
            return
        }

        const payload = getDecodedPayloadFromJWT<{ id: string }>(refreshToken)
        if (!payload || !payload.id) {
            response.status(401).json({ error: "Unauthorized" })
            throw new PayloadError("payload is undefined or cannot be decoded")
            // return
        }
        const accessToken = generateAccessToken(payload.id)
        response.status(200).json({ accessToken })
    } catch (error) {
        next(error)
    }
}

export const forgetPassword = (request: Request, response: Response, next: NextFunction) => {
    response.send("forgetPassword implementation pending....")
}


export const verifyEmail = (request: Request, response: Response, next: NextFunction) => {
    // Yes this is going to verify but i believe we need a 3rd party system for that
    // then what this gonna do exactly
    response.send("verifyEmail implementation pending....")
}

// protected route
export const me = (request: Request, response: Response, next: NextFunction) => {
    try {
        const authorization = request.headers.authorization;
        if (!authorization) {
            response.status(401).json({ error: "Error: No token in header" })
            return
        }
        const token = authorization.split(" ")[1]
        // console.log(token)
        if (!token) {
            response.status(401).json({ error: "TokenError: Invalid token in header" })
            return
        }
        const isTokenValid = verifyToken(token)
        if (!isTokenValid) {
            response.status(401).json({ error: "TokenError: Token Verification Failed" })
            return
        }
        const id = getDecodedPayloadFromJWT<{ id: string, usename: string, role: string }>(token)?.id
        if (!id) {
            response.status(401).json({ error: "DecodeError: id decode failed" })
            return
        }
        const { success, data, message } = getMyData(id)
        if (!success || !data) {
            response.status(401).json({ error: message })
            return
        }
        return response.status(200).json({
            routeStatus: {
                status: true,
                message: message,
                data
            }
        })
    } catch (error) {
        // if you see internal server error means the erro middleware handled it 
        next(error)
    }
}