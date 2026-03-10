import { type User, users } from "../models/user.models"
import { SuccessStatus } from "../types"


// createUser()
// getUserByEmail()
// getUserById()
// verifyPassword()
// hashPassword()
// updateUserPassword()


// const getUserByEmail = (email: User["email"]): User | undefined => {
//     return users.find(user => user.email === email)
// }

// const getUserById = (id: User["id"]): User | undefined => {
//     return users.find(user => user.id === id)
// }

// const verifyPassword = ({ email, password }: Pick<User, "email" | "password">) => {
//     return users.some(user => user.email === email && user.password === password)
// }

// const hashPassword = ({ email, password }: Pick<User, "email" | "password">) => {
//     return users.some(user => user.email === email && user.password === password)
// }



// register()
//  ├─ validateInput()
//  ├─ hashPassword()
//  ├─ createUser()
//  └─ return success

// authRouter.post("/register", register);
// authRouter.post("/login", login);
// authRouter.post("/logout", logout);
// authRouter.post("/refresh", refresh);
// authRouter.post("/forget-password", forgetPassword);
// authRouter.post("/reset-password", resetPassword);
// authRouter.get("/verify-email", verifyEmail);
// authRouter.get("/me", me);

// used in registration
export const createUser = ({ email, password }: Pick<User, "password" | "email">): SuccessStatus & { user?: User } => {
    const newUser: User = {
        id: Date.now(),
        email,
        password,
        _created_at: Date.now()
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
export const loginUser = ({ email, password }: Pick<User, "password" | "email">): SuccessStatus & { message: string } => {
    try {
        const user = users.find(user => user.email === email)
        if (user && user.password === password) {
            return {
                success: true,
                message: "Logged in successfully"
            }
        } else {
            return {
                success: false,
                // User not found in database or wronge password
                message: "Invalid Credentials"
            }
        }
    } catch (error) {
        console.error(error)
        return { success: false, message: "Server: error while login" }
    }
}