import "dotenv/config";
import app from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./config/logger.js";
import { prisma } from "./database/prisma.js";

const PORT = env.port;

const server = app.listen(PORT, "0.0.0.0", () => {
  logger.info({
    event: "server.started",
    port: PORT,
    message: `Commerce Hub API running on port ${PORT}`,
  });
});

async function shutdown(signal: string) {
  logger.info({
    event: "server.shutdown",
    signal,
  });

  try {
    await prisma.$disconnect();

    server.close(() => {
      logger.info({
        event: "server.closed",
      });

      process.exit(0);
    });
  } catch (error) {
    logger.error({
      event: "server.shutdown.error",
      error,
    });

    process.exit(1);
  }
}

process.on("SIGTERM", () => {
  shutdown("SIGTERM");
});

process.on("SIGINT", () => {
  shutdown("SIGINT");
});