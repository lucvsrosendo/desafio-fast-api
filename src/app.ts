import Fastify from "fastify";

import { driverRoutes } from "./modules/drivers/routes/driver-routes.js";
import { errorHandler } from "./shared/http/error-handler.js";
import { notFoundHandler } from "./shared/http/not-found-handler.js";

export function buildApp() {
  const app = Fastify({
    logger: true
  });

  app.get("/health", async () => ({
    status: "ok",
    service: "node-formula-1"
  }));

  app.register(driverRoutes, { prefix: "/api" });
  app.setErrorHandler(errorHandler);
  app.setNotFoundHandler(notFoundHandler);

  return app;
}
