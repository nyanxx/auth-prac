import { randomBytes, pbkdf2Sync, timingSafeEqual } from "node:crypto";
import { getUserByEmail, getUsers } from "../models/users.models";

// basic implementation of hashing (later move to bcrypt)
export const hashPassword = (password: string) => {
    const salt = randomBytes(16).toString("hex");
    const iterations = 10000;
    const keyLength = 64;
    const digest = "sha512";

    const derivedKey = pbkdf2Sync(password, salt, iterations, keyLength, digest);
    const hashedPassword = `${iterations}:${salt}:${derivedKey.toString('hex')}`;
    return hashedPassword;
};

// basic implementation of verifying password (later move to bcrypt)
type Status = { success: boolean; message: string; };
export type VerificationStatus = { verificationStatus: Status };
export const verifyPassword = ({ email, password }: { email: string; password: string; }): VerificationStatus => {
    // const users = getUsers()
    // const user = users.find(user => user.email === email);
    const user = getUserByEmail(email)
    if (!user) return { verificationStatus: { success: false, message: "User not found!" } };
    const [iterations, salt, keyHex] = user.hashedPassword.split(':');
    if (!iterations || !salt || !keyHex) return { verificationStatus: { success: false, message: "Improper hash" } };
    const keyBuffer = Buffer.from(keyHex, 'hex');
    const derivedKey = pbkdf2Sync(password, salt, parseInt(iterations), keyBuffer.length, 'sha512');
    const verificaion = timingSafeEqual(keyBuffer, derivedKey)
    return { verificationStatus: { success: verificaion, message: verificaion ? "Verification success" : "Verification failed" } };
};

// also see how it is actually done! how other people implements
// export const updateUserPassword = () => {
//     // on what basis - id or email
//     // do i need to give old password or not?
//     // will use be logged in or not
//     // if use is logged in it's a password change
//     // any other password change out of login will be when the use forgets the password
//     // so if the user forgets the password on what basis should i allow the use to change the password
// }



export const validateInput = (value: string, type: "username" | "password" | "email") => {
    const regexs = [
        {
            type: "email",
            regex: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/
        },
        {
            type: "username",
            regex: /^[a-zA-Z][a-zA-Z0-9-_]{3,23}$/
        },
        {
            type: "password",
            regex: /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%]).{8,24}$/
        }
    ]
    const TYPE = regexs.find(t => t.type === type)!
    const isValid = TYPE.regex.test(value)
    return isValid
}