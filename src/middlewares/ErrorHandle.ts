import { Request, Response, NextFunction } from "express";
import { CustomError } from "../errors/custom.error";
import { information, message, obtenerDatosError } from "../utils";
import { logger } from "../config/logger.adapter";

export function ErrorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (err instanceof CustomError) {
    return res.status(err.statusCode).json({
      information: err.information,
      message: err.message,
      data: err?.data?.data ?? {},
    });
  }

  // Si no es un CustomError -> error inesperado
  logger.error(information.ErrorUnknown, { error: obtenerDatosError(err) });
  return res.status(500).json({
    information: information.ServerErrorInternal,
    message: message.failed,
    data: {},
  });
}
