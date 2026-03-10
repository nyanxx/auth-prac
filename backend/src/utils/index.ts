import { randomBytes, pbkdf2Sync, timingSafeEqual } from "node:crypto";
import { getUsers, type User } from "../models/users.models";

export const getUserByEmail = (email: User["email"]): User | undefined => {
    const users = getUsers()
    return users.find(user => user.email === email)
}

export const getUserById = (id: User["id"]): User | undefined => {
    const users = getUsers()
    return users.find(user => user.id === id)
}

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
export const verifyPassword = ({ email, password }: { email: string; password: string; }): { verificationStatus: { success: boolean; message: string; }; } => {
    const users = getUsers()
    const user = users.find(user => user.email === email);
    if (!user) return { verificationStatus: { success: false, message: "User not found!" } };
    const [iterations, salt, keyHex] = user.hashedPassword.split(':');
    if (!iterations || !salt || !keyHex) return { verificationStatus: { success: false, message: "Improper hash" } };
    const keyBuffer = Buffer.from(keyHex, 'hex');
    const derivedKey = pbkdf2Sync(password, salt, parseInt(iterations), keyBuffer.length, 'sha512');
    return { verificationStatus: { success: timingSafeEqual(keyBuffer, derivedKey), message: "Verification success" } };
};

// also see how it is actually done! how other people implements 
export const updateUserPassword = () => {
    // on what basis - id or email 
    // do i need to give old password or not?
    // will use be logged in or not 
    // if use is logged in it's a password change
    // any other password change out of login will be when the use forgets the password
    // so if the user forgets the password on what basis should i allow the use to change the password
}


