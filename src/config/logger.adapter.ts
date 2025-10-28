import { createLogger, format, transports } from "winston";
import { currentDate } from "../utils/date.handle";

const { combine, timestamp, printf, colorize } = format;
const date = currentDate();
const path = "src/logs/";

const logFormat = printf(({ level, message, timestamp, ...meta }) => {
  let error = "";
  if (meta && Object.keys(meta).length > 0) {
    error = " " + JSON.stringify(meta, null, 2);
  }
  return `[${timestamp}] [${level.toUpperCase()}]: ${message}${error}`;
});

export const logger = createLogger({
  level: "info",
  format: combine(timestamp({ format: "YYYY-MM-DD HH:mm:ss" }), logFormat),
  transports: [
    new transports.Console({
      format: combine(colorize(), timestamp(), logFormat),
    }),
    new transports.File({
      filename: `${path}${date}.log`,
    }),
  ],
});
