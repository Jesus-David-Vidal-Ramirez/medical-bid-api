import "dotenv/config";
import { get } from "env-var";

export const envs = {
  PORT: get("PORT").required().asPortNumber(),

  DATABASE_NAME: get("DATABASE_NAME").required().asString(),
  DATABASE_USER: get("DATABASE_USER").required().asString(),
  DATABASE_PASSWORD: get("DATABASE_PASSWORD").required().asString(),
  DATABASE_HOST: get("DATABASE_HOST").required().asString(),
  DATABASE_PORT: get("DATABASE_PORT").required().asPortNumber(),

  JWT_SECRET: get("JWT_SECRET").required().asString(),
};
