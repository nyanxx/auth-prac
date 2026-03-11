import { addUser, updateUserPasswordByEmail, type User } from "../models/users.models"
import { hashPassword, verifyPassword } from "../utils"
import { getUserByEmail } from "../models/users.models"
import { nanoid } from "nanoid"

// ************************************************************
// createUser() ✅
// getUserByEmail() ✅ 
// getUserById() ✅
// hashPassword() ✅
// verifyPassword() ✅
// ************************************************************
// updateUserPassword()  resetPassword???????? sure on this route???? ⁉️
// know more about it
// ************************************************************
// register()
//  ├─ validateInput() (i think this can be acheived by introducing zod only) ⏳
//  ├─ hashPassword() ✅
//  ├─ createUser() ✅
//  └─ return success ✅
// ************************************************************
// generateAccessToken(userId)
// generateRefreshToken(userId)
// verifyAccessToken(token)
// verifyRefreshToken(token)
// decodeToken(token)
// ************************************************************
// signJWT(payload, secret, expiry)
// verifyJWT(token, secret)
// ************************************************************
// authRouter.post("/register", register);
// authRouter.post("/login", login);
// authRouter.post("/logout", logout);
// authRouter.post("/refresh", refresh);
// authRouter.post("/forget-password", forgetPassword);
// authRouter.post("/reset-password", resetPassword);
// authRouter.get("/verify-email", verifyEmail);
// authRouter.get("/me", me);
// ************************************************************

// used in registration
type ServiceResult<T = unknown> = {
    success: boolean,
    data?: T,
    message?: string
}

export const createUser = ({ email, password }: { email: string, password: string }): ServiceResult<User> => {
    const user = getUserByEmail(email)
    if (user) {
        return { success: false, message: "User already exist" }
    }
    const newUser: User = {
        id: nanoid(),
        email,
        hashedPassword: hashPassword(password),
        createdAt: Date.now()
    }
    try {
        addUser(newUser)
        return {
            success: true,
            data: newUser,
            message: "User added succefully!"
        }
    } catch (error) {
        console.error(error)
        return { success: false, message: "Error adding user" }
    }
}

// used in login
export const loginUser = ({ email, password }: { email: string, password: string }): ServiceResult<{ username: string }> => {
    try {
        const user = getUserByEmail(email)
        const { success, message } = verifyPassword({ email, password }).verificationStatus
        if (user && success) {
            return {
                success: true,
                // message: message,
                data: { username: user.username || "[Username]" },
                message: "Logged in successfully"
            }
        } else {
            return {
                success: false,
                // message: message,
                // User not found in database or wrong password
                message: "Invalid Credentials"
            }
        }
    } catch (error) {
        console.error(error)
        return { success: false, message: "Server: error while login" }
    }
}

export const updatePassword = ({ email, newPassword }: { email: string, newPassword: string }): ServiceResult => {
    const user = getUserByEmail(email)
    if (!user) return { success: false, message: "User not found" }
    try {
        updateUserPasswordByEmail(email, newPassword)
        return { success: true, message: "Password update succesfully" }
    } catch (error) {
        return { success: false, message: `${error}` }
    }
}

export const generateRefreshToken = () => {


}


export const generateAccessToken = () => {

}

