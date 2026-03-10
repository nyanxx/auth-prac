import { type User, users } from "../models/user.models"
import { SuccessStatus } from "../types"
import { getUserByEmail, hashPassword, verifyPassword } from "../utils"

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
export const createUser = ({ email, password }: { email: string, password: string }): SuccessStatus & { user?: User } => {
    const newUser: User = {
        id: Date.now(),
        email,
        hashedPassword: hashPassword(password),
        createdAt: Date.now()
    }
    try {
        users.push(newUser)
        return {
            success: true,
            user: newUser
        }
    } catch (error) {
        console.error(error)
        return { success: false }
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