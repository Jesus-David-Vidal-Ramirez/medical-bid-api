import { Router } from "express";
import { AuthController } from "./controller";
import { AuthMiddleware } from "@/middlewares/AuthMiddleware";
import { AuthService } from "../services/auth/auth.service";

export class AuthRoutes {
  static get routes() {
    const router = Router();
    const authService = new AuthService();
    const authController = new AuthController(authService);

    router.post("/login", authController.loginCtrl);
    router.post(
      "/refresh-login",
      [AuthMiddleware.validateJWT],
      authController.refreshCtrl
    );

    return router;
  }
}
