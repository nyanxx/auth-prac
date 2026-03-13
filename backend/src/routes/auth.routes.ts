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
authRouter.post("/reset-password", resetPassword);

authRouter.post("/refresh", refresh);
authRouter.post("/forget-password", forgetPassword);
authRouter.get("/verify-email", verifyEmail);

authRouter.get("/me", me);
// authRouter.get("/dashboard", dashboard);
// authRouter.get("/profile", profile);
// authRouter.get("/settings", settings);

export default authRouter;