const pino = require("pino");
const { env, logLevel } = require("../config/env");

const logger = pino(
  { level: logLevel },
  env === "development"
    ? pino.transport({
        target: "pino-pretty",
        options: { colorize: true, translateTime: "SYS:standard" },
      })
    : undefined
);

module.exports = logger;
