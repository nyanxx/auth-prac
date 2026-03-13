import { Request, Response, NextFunction } from "express"
import { createUser, generateAccessToken, generateRefreshToken, getDecodedPayloadFromJWT, getMyData, loginUser, updatePassword, verifyJWT, verifyToken } from "../services/auth.services"
import config from "../config/config"
import { PayloadError } from "../errors"

export const register = (request: Request<{}, {}, { email: string, password: string }>, response: Response, next: NextFunction) => {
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
    try {
        const { email, password } = request.body
        const { success, message, data: userData } = loginUser({ email, password })
        if (!success) {
            response.status(401).json({
                loginStatus: {
                    status: false,
                    message: message
                }
            })
        }
        if (!userData) {
            console.error("LoginError: Data is undefined!")
            return // should this be return or throw?
        }
        const userRefreshToken = generateRefreshToken(userData.id)
        const userAccessToken = generateAccessToken(userData.id)

        response.cookie("refreshToken", userRefreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: true,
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
        const { success, message } = updatePassword({ email, newPassword })
        if (success) {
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
}

export const logout = (request: Request, response: Response, next: NextFunction) => {
    try {
        const refreshToken = request.cookies?.refreshToken;
        if (!refreshToken) {
            return response.status(401).json({ message: "No refresh token found" });
        }
        response.clearCookie("refreshToken", {
            path: "/",
            secure: true,
            sameSite: true,
            httpOnly: true
        },);
        response.status(200).json({ message: "Logged out successfully" });
    } catch (error) {
        next(error)
    }
}

export const refresh = (request: Request, response: Response, next: NextFunction) => {
    try {
        const refreshToken = request.cookies.refreshToken
        if (!refreshToken || !verifyToken(refreshToken)) response.status(401).json({ error: "Unauthorized" })

        const payload = getDecodedPayloadFromJWT<{ id: string }>(refreshToken)
        if (!payload || !payload.id) throw new PayloadError("payload is undefined or cannot be decoded")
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
        if (!token) {
            response.status(401).json({ error: "TokenError: Invalid token in header" })
            return
        }
        const secretKey = config.secretKey!
        const isTokenValid = verifyJWT(token, secretKey)
        if (verifyJWT(token, secretKey)) {
            const id = getDecodedPayloadFromJWT<{ id: string, usename: string, role: string }>(token)?.id
            if (!id) return
            const { success, data, message } = getMyData(id)
            if (success) {
                response.status(200).json({
                    routeStatus: {
                        status: true,
                        message: message,
                        data
                    }
                })
            } else {
                response.status(401).json({ error: "TokenError: Token Verification Failedf" })
            }

        } else {
            response.status(401).json({ error: "TokenError: Token Verification Failed" })

        }

    } catch (error) {
        next(error)
    }

}
