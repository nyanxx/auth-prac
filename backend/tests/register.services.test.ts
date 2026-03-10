import { describe, expect, test } from '@jest/globals';
import { hashPassword, verifyPassword } from "../src/utils"


test("Check if the hash pattern is proper or not", () => {
    const result = hashPassword("root123")
    const regex = /^10000:[a-f0-9]{32}:[a-f0-9]{128}$/
    console.log(result)
    try {
        expect(result).toMatch(regex)
    } catch (error) {
        throw new Error("HashedPassword doesn't match the proper pattern / regex\n" + error);
    }
});

test("Password verfificaton", () => {
    const result = verifyPassword({ email: "pun@moo.com", password: "root123" })
    const expected = { verificationStatus: { message: "Verification success", success: true } }
    try {
        expect(result).toEqual(expected)
    } catch (error) {
        throw new Error("Password verfificaton should result in true \n" + error)
    }
});