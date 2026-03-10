import { addUser, type User } from "../models/users.models"
import { SuccessStatus } from "../types"
import { getUserByEmail, hashPassword, verifyPassword } from "../utils"
import { nanoid } from "nanoid"

// createUser() ✅
// getUserByEmail() ✅ 
// getUserById() ✅
// hashPassword() ✅
// verifyPassword() ✅


// updateUserPassword()

// register()
//  ├─ validateInput() (i think this can be acheived by introducing zod only)
//  ├─ hashPassword() ✅
//  ├─ createUser() ✅
//  └─ return success ✅

// authRouter.post("/register", register);
// authRouter.post("/login", login);
// authRouter.post("/logout", logout);
// authRouter.post("/refresh", refresh);
// authRouter.post("/forget-password", forgetPassword);
// authRouter.post("/reset-password", resetPassword);
// authRouter.get("/verify-email", verifyEmail);
// authRouter.get("/me", me);

// used in registration
export const createUser = ({ email, password }: { email: string, password: string }): SuccessStatus & { user?: User, message: string } => {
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
            user: newUser,
            message: "User added succefully!"
        }
    } catch (error) {
        console.error(error)
        return { success: false, message: "Error adding user" }
    }
}

// used in login
export const loginUser = ({ email, password }: { email: string, password: string }): SuccessStatus & { message: string } => {
    try {
        const user = getUserByEmail(email)
        const { success, message } = verifyPassword({ email, password }).verificationStatus
        if (user && success) {
            return {
                success: true,
                message: "Logged in successfully"
            }
        } else {
            return {
                success: false,
                // User not found in database or wrong password
                message: "Invalid Credentials"
            }
        }
    } catch (error) {
        console.error(error)
        return { success: false, message: "Server: error while login" }
    }
}