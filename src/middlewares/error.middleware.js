const logger = require("../utils/logger");
const { env } = require("../config/env");

function errorHandler(err, req, res, next) {
  logger.error(
    {
      cid: req.correlationId,
      error: err.message,
      stack: env === "development" ? err.stack : undefined,
    },
    "Unhandled error"
  );

  res.status(err.statusCode || 500).json({
    success: false,
    message: env === "development" ? err.message : "Internal Server Error",
    cid: req.correlationId,
  });
}

module.exports = errorHandler;
