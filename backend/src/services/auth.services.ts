import { addUser, getUserById, updateUserPasswordByEmail, type User } from "../models/users.models"
import { hashPassword, verifyPassword } from "../utils"
import { getUserByEmail } from "../models/users.models"
import { nanoid } from "nanoid"
import { createHmac, timingSafeEqual } from "crypto"
import config from "../config/config"
import { Data, getDataByUserId } from "../models/data.models"
import { TokenError } from "../errors"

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
// generateAccessToken(userId, username, role) ✅
// generateRefreshToken(userId) ✅
// verifyAccessToken(token) & verifyRefreshToken(token) > verifyJWT(token, secretKey) ✅
// decodeToken(token) ⁉️
// ************************************************************
// signJWT(payload, secret, expiry) ✅
// verifyJWT(token, secret) ✅
// ************************************************************
// authRouter.post("/register", register);  ⏳
// authRouter.post("/login", login); ⏳
// authRouter.post("/logout", logout);
// authRouter.post("/refresh", refresh);
// authRouter.post("/forget-password", forgetPassword);  
// authRouter.post("/reset-password", resetPassword); ⏳
// authRouter.get("/verify-email", verifyEmail);
// authRouter.get("/me", me); ⏳
// ************************************************************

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

export const loginUser = ({ email, password }: { email: string, password: string }): ServiceResult<{ id: string, username: string }> => {
    try {
        const user = getUserByEmail(email)
        const { success, message } = verifyPassword({ email, password }).verificationStatus
        if (user && success) {
            return {
                success: true,
                // message: message,
                data: {
                    id: user.id,
                    username: user.username || "[Username]"
                },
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

export const getMyData = (id: string): ServiceResult<Data> => {
    const myData = getDataByUserId(id)
    if (!myData) return { success: false, message: "You don't have any data" }
    return { success: true, data: myData, message: "Data fetched successfully" }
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

const generateHMACSHA256 = (text: string, key: Buffer): string => {
    if (!key) throw new Error("No secret key provided")
    const hmacObject = createHmac('sha256', key);
    hmacObject.update(text)
    return hmacObject.digest('base64url');
}

const signJWT = (payload: {}, key: Buffer, exp: "30s" | "7m" | "15m" | "1d" | "15d") => {
    if (!key) throw new Error("No secret key provided")
    const time = {
        "30s": 30,
        "7m": 420,
        "15m": 900,
        "1d": 86400,
        "15d": 1296000
    }
    const expInSec = time[exp]
    const currentTime = Math.floor(Date.now() / 1000)
    const expiresAt = currentTime + expInSec
    const payloadWithExp = { ...payload, exp: expiresAt }
    const encodedHeader = encodeBase64URL(JSON.stringify({ alg: "HS256", typ: "JWT" }))
    const encodedPayload = encodeBase64URL(JSON.stringify(payloadWithExp))
    const signatureHMAC = generateHMACSHA256(encodedHeader + "." + encodedPayload, key)
    return `${encodedHeader}.${encodedPayload}.${signatureHMAC}`
}

export const verifyJWT = (token: string, key: Buffer) => {
    if (!key) throw new Error("No secret key provided")
    const [encodedHeader, encodedPayload, providedSignature] = token.split(".")
    if (!encodedHeader || !encodedPayload || !providedSignature) throw new TokenError("Invalid token") // this token verificaton can be better but this still suffic
    const signatureHMAC = generateHMACSHA256(`${encodedHeader}.${encodedPayload}`, key)
    // if (signatureHMAC.length !== providedSignature.length) throw new TokenError("Signature buffer length mismatch")
    if (signatureHMAC.length !== providedSignature.length) return false
    if (!timingSafeEqual(Buffer.from(signatureHMAC, 'base64url'), Buffer.from(providedSignature, 'base64url'))) return false // verificaion failed
    // If current time > exp, the token is expired.
    const { exp } = JSON.parse(decodeBase64URL(encodedPayload))
    if (!exp) {
        return false
    }
    const currentTime = Math.floor(Date.now() / 1000)
    if (currentTime > exp) return false
    return true
}

const secretKey = config.secretKey!

try {
    const payload = { id: "_lPuCUu8gmhRJIr1OoKmb", role: "member" }
    const token = signJWT(payload, secretKey, "30s")
    const [encodedHeader, encodedPayload, providedSignature] = token.split(".")
    const modifiedEncodedPayload = encodeBase64URL(JSON.stringify({ id: "_lPuCUu8gmhRJIr1OoKmb", role: "admin" }))
    const alteredToken = `${encodedHeader}.${modifiedEncodedPayload}.${providedSignature}`
    // console.log(token)
    // console.log(verifyJWT(token, secretKey)) // true
    // console.log(verifyJWT(alteredToken, secretKey)) // false
} catch (error) {
    console.error(error)
}


// wrappers
export const generateRefreshToken = (id: string): string => {
    // return signJWT({ id }, secretKey, "15d")
    return signJWT({ id }, secretKey, "30s") // after testing change the timing to 15days
}
export const generateAccessToken = (id: string): string => {
    const user = getUserById(id)
    if (!user) throw new Error("NotFound: User not found!")
    const role = "member"
    const usename = user.username // don't enforce "!" for now later when moved to modern lib or if the "?" is removed from the username this will be fixed
    // return signJWT({ id, usename, role }, secretKey, "7m")
    return signJWT({ id, usename, role }, secretKey, "30s") // after testing change the timing to 7minutes
}
export const verifyToken = (token: string): boolean => {
    return verifyJWT(token, secretKey)
}


export const getDecodedPayloadFromJWT = <T = unknown>(jwtToken: string): T | undefined => {
    const [encodedHeader, encodedPayload, providedSignature] = jwtToken.split(".")
    if (!encodedHeader || !encodedPayload || !providedSignature) throw new TokenError("Invalid token") // this token verificaton can be better but this still suffic
    const decodedPayload = decodeBase64URL(encodedPayload)
    try {
        return JSON.parse(decodedPayload) as T
    } catch (error) {
        return undefined
    }
}

// const refreshToken = generateRefreshToken("_lPuCUu8gmhRJIr1OoKmb")
// console.log(refreshToken)
// const accessToken = generateAccessToken("_lPuCUu8gmhRJIr1OoKmb", "test", "member")
// console.log(accessToken)


export const storeRefreshTokenInHTTPOnlyCookie = () => {
    // i believe  this is done via response by setcookie?? not sure
}

// console.log(verifyJWT(refreshToken, secretKey))
// console.log(verifyJWT(accessToken, secretKey))