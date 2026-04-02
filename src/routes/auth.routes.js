import { Router } from "express";
import * as authController from "../controllers/auth.controller.js"

const authRouter = Router();

authRouter.post("/register", authController.register)
authRouter.post("/login", authController.login)
authRouter.get("/get-me", authController.getMe)
// Get/api/auth/refresh-token
authRouter.get("/refresh-token", authController.refreshToken)
authRouter.get("/logout", authController.logout)
authRouter.get("/logout-all", authController.logoutAll)

// verify-email
authRouter.get("/verify-email", authController.verifyEmail)


export default authRouter;