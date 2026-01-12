const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const logger = require("./utils/logger");
const { corsOrigin } = require("./config/env");

// middlewares
const correlationId = require("./middlewares/correlationId.middleware");
const notFound = require("./middlewares/notFound.middleware");
const errorHandler = require("./middlewares/error.middleware");
const apiLimiter = require("./middlewares/rateLimit.middleware");

// routes
const systemRoutes = require("./routes/system.routes");
const articlesRoutes = require("./routes/articles.routes");
const authRoutes = require("./routes/auth.routes");

const app = express();

// ================== BASIC MIDDLEWARE ==================
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// ================== SECURITY HARDENING =================
app.use(
  cors({
    origin: corsOrigin,
    allowedHeaders: ["Content-Type", "Authorization", "x-correlation-id"],
  })
);
app.use(helmet());

// ================== OBSERVABILITY ======================
app.use(correlationId);

// logging manual (AMAN untuk Node.js v22)
app.use((req, res, next) => {
  res.on("finish", () => {
    logger.info({
      method: req.method,
      url: req.originalUrl,
      status: res.statusCode,
      cid: req.correlationId,
    });
  });
  next();
});

// ================== RATE LIMIT =========================
app.use(apiLimiter);

// ================== ROUTES =============================
// system / health
app.use(systemRoutes);

// authentication
app.use("/api/auth", authRoutes);

// articles CRUD
app.use("/api/articles", articlesRoutes);

// ================== ERROR HANDLING =====================
app.use(notFound);
app.use(errorHandler);

module.exports = app;
