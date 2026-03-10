import { Router } from "express";
import {
    forgetPassword,
    login,
    logout,
    me,
    refresh,
    register,
    resetPassword,
    verifyEmail,
} from "../controllers/auth.controllers";

const authRouter: Router = Router();

authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.post("/logout", logout);
authRouter.post("/refresh", refresh);
authRouter.post("/forget-password", forgetPassword);
authRouter.post("/reset-password", resetPassword);
authRouter.get("/verify-email", verifyEmail);
authRouter.get("/me", me);

export default authRouter;