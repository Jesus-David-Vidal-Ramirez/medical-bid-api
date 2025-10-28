import express, { Router } from "express";
import { sequelize } from "../data/sequelizeConnection";
import { ErrorHandler } from "../middlewares/ErrorHandle";
import cors from "cors";
import { logger } from "../config/logger.adapter";
import { information, obtenerDatosError } from "../utils";
import compression from "compression";
interface Options {
  port: number;
}

export class Server {
  private app = express();
  private serverListener?: any;
  private port: number;

  constructor(options: Options) {
    const { port } = options;
    this.port = port;
    this.configure();
  }

  private configure() {
    //* Middlewares para el formato de la solicitudes

    this.app.disable("x-powered-by");
    this.app.use(cors());
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true })); // x-www-form-urlencoded
    this.app.use(compression());

    //* Ruta Inicial
    this.app.get("/", (req, res) => {
      return res.json("MEDICAL-BID-API");
    });
  }

  public setRoutes(router: Router) {
    this.app.use(router);
    // * Middleware para los errores
    this.app.use(ErrorHandler);
  }

  async start() {
    try {
      //conectar a la BD
      sequelize;

      // luego arrancamos el servidor
      this.app.listen(this.port, () => {
        console.log(`corriendo en el puerto ${this.port}`);
      });
    } catch (error) {
      logger.error(information.ErrorUnknown, {
        error: obtenerDatosError(error),
      });
      console.error("❌ No se pudo conectar a la BD");
    }
  }

  public close() {
    this.serverListener?.close();
    sequelize.close();
  }
}
