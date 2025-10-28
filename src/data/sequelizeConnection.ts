import { envs } from "../config";
import { sequelizeMysql } from "./mysqlDatabase";

const db = new sequelizeMysql({
  port: envs.DATABASE_PORT,
  host: envs.DATABASE_HOST,
  database: envs.DATABASE_NAME,
  username: envs.DATABASE_USER,
  password: envs.DATABASE_PASSWORD,
});

db.authenticate();

export const sequelize = db.getSequelize();
