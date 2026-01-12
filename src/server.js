const app = require("./app");
const { port } = require("./config/env");
const { connectDB } = require("./config/db");
const logger = require("./utils/logger");

async function bootstrap() {
  await connectDB();

  app.listen(port, () => {
    logger.info({ port }, "Server running");
  });
}

bootstrap();
