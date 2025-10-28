import { Sequelize } from "sequelize";
import { logger } from "../config/logger.adapter";
import { obtenerDatosError } from "../utils";

interface Options {
  port: number;
  host: string;
  database: string;
  username: string;
  password: string;
}

export class sequelizeMysql {
  private port: number;
  private host: string;
  private database: string;
  private username: string;
  private password: string;

  private sequelize: Sequelize;

  constructor(options: Options) {
    const { port, database, username, password, host } = options;
    this.port = port;
    this.host = host;
    this.database = database;
    this.username = username;
    this.password = password;
    this.sequelize = new Sequelize(database, username, password, {
      host: host,
      port: port,
      dialect: "mysql",
      dialectOptions: {
        multipleStatements: true,
      },
      define: {
        timestamps: false,
      },
      pool: {
        max: 30,
        min: 0,
        acquire: 30000,
        idle: 5000,
      },
    });
  }

  public async authenticate() {
    try {
      await this.sequelize.authenticate();
      console.log("✅ Conexión a la base de datos establecida correctamente.");
    } catch (error) {
      logger.error("error - Base de datos", {
        error: obtenerDatosError(error),
      });
      console.error("❌ Error al conectar a la base de datos:", error);
    }
  }

  public getSequelize() {
    return this.sequelize;
  }
}
