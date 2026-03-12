import { addUser, updateUserPasswordByEmail, type User } from "../models/users.models"
import { hashPassword, verifyPassword } from "../utils"
import { getUserByEmail } from "../models/users.models"
import { nanoid } from "nanoid"
import { createHmac, timingSafeEqual } from "crypto"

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
// signJWT(payload, secret, expiry) ⏳
// verifyJWT(token, secret) ⏳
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


const encodeBase64URL = (text: string): string => {
    // return buffer.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');;
    return Buffer.from(text, 'utf8').toString('base64url');;
}

const decodeBase64URL = (encoded: string): string => {
    // let base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
    // while (base64.length % 4) {
    //     base64 += '=';
    // }
    // return Buffer.from(base64, 'base64').toString('utf8');
    return Buffer.from(encoded, 'base64url').toString('utf8');
}

// Ensure the secret is treated as utf-8 consistently
const secretKey = Buffer.from(process.env.SECRET_KEY_CUSTOM_JWT!, "utf-8")

const generateHMACSHA256 = (text: string, key: Buffer): string => {
    if (!key) throw new Error("no secret key provided")
    const hmacObject = createHmac('sha256', key);
    hmacObject.update(text)
    return hmacObject.digest('base64url');
}

const signJWT = (payload: {}, key: Buffer) => {
    // expires in login pending
    if (!key) throw new Error("no secret key provided")
    const encodedHeader = encodeBase64URL(JSON.stringify({ alg: "HS256", typ: "JWT" }))
    const encodedPayload = encodeBase64URL(JSON.stringify(payload))
    const signatureHMAC = generateHMACSHA256(encodedHeader + "." + encodedPayload, key)
    return `${encodedHeader}.${encodedPayload}.${signatureHMAC}`
}

const verifyJWT = (token: string, key: Buffer) => {
    if (!key) throw new Error("no secret key provided")
    const [encodedHeader, encodedPayload, providedSignature] = token.split(".")
    if (!encodedHeader || !encodedPayload || !providedSignature) throw new Error("invalid token") // this token verificaton can be better but this still suffic
    const signatureHMAC = generateHMACSHA256(`${encodedHeader}.${encodedPayload}`, key)
    try {
        const result = timingSafeEqual(Buffer.from(signatureHMAC, 'utf8'), Buffer.from(providedSignature, 'utf8'))
        return result
    } catch (error) {
        return false
        // throw new Error("RangeError: Input buffers must have the same byte length")
    }
}

if (secretKey) {
    const payload = { id: "_lPuCUu8gmhRJIr1OoKmb", role: "member" }

    const token1 = signJWT(payload, secretKey)
    // console.log(token1)

    const [encodedHeader, encodedPayload, providedSignature] = token1.split(".")

    const modifiedEncodedPayload = encodeBase64URL(JSON.stringify({ id: "_lPuCUu8gmhRJIr1OoKmb", role: "admin" }))

    const alteredToken1 = `${encodedHeader}.${modifiedEncodedPayload}.${providedSignature}`

    console.log(verifyJWT(token1, secretKey)) // true

    console.log(verifyJWT(alteredToken1, secretKey)) // false
}

export const generateRefreshToken = () => {
    // pending...
}

export const generateAccessToken = () => {
    // pending...
}
