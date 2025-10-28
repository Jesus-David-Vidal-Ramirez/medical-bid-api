import { NextFunction, Response } from "express";
import { JwtAdapter } from "../config";
import { obtenerDatosError, information, message } from "../utils";
import { IRequest } from "../interface";
import { logger } from "../config/logger.adapter";

export class AuthMiddleware {
  static async validateJWT(req: IRequest, res: Response, next: NextFunction) {
    const authorization = req.header("Authorization");
    if (!authorization)
      return res.status(401).json({
        message: message.failed,
        information: information.ErrorProvidedToken,
      });
    if (!authorization.startsWith("Bearer "))
      return res.status(401).json({
        message: message.failed,
        information: information.ErrorBearerToken,
      });

    const token = authorization.split(" ").at(1) || "";

    try {
      const payload = await JwtAdapter.validateToken<{
        id: number;
        usuario: string;
        nombre: string;
      }>(token);
      if (!payload)
        return res.status(401).json({
          message: message.failed,
          information: information.ErrorInvalidToken,
        });

      req.id = payload.id;
      req.usuario = payload.usuario;
      req.nombre = payload.nombre;

      next();
    } catch (error) {
      logger.error("error - desconocido", { error: obtenerDatosError(error) });
      res.status(500).json({
        message: message.failed,
        information: information.ServerErrorInternal,
        data: {},
      });
    }
  }
}
