import { Request, Response, NextFunction } from "express";
import { IRequest } from "@/interface";
import { AuthService } from "../services/auth/auth.service";

export class AuthController {
  //* ID constructor(){ }
  constructor(public readonly authService: AuthService) {}

  loginCtrl = (req: Request, res: Response, next: NextFunction) => {
    const { username, password } = req.body;

    this.authService
      .loginUser({ username, password }!)
      .then((user) => res.json(user))
      .catch((error) => next(error));
  };

  refreshCtrl = (req: IRequest, res: Response, next: NextFunction) => {
    const id = req.id;
    const usuario = req.usuario;

    this.authService
      .refreshAuth({ id: Number(id), usuario: String(usuario) })
      .then((user) => res.json(user))
      .catch((error) => next(error));
  };
}
