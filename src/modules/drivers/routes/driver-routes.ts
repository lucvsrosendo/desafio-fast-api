import type { FastifyInstance } from "fastify";
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider
} from "fastify-type-provider-zod";

import { DriverController } from "../controllers/driver-controller.js";
import { InMemoryDriverRepository } from "../repositories/in-memory-driver-repository.js";
import {
  createDriverBodySchema,
  driverParamsSchema,
  driverSchema,
  errorResponseSchema
} from "../schemas/driver-schema.js";
import { DriverService } from "../services/driver-service.js";

const driverRepository = new InMemoryDriverRepository();
const driverService = new DriverService(driverRepository);
const driverController = new DriverController(driverService);

export async function driverRoutes(app: FastifyInstance): Promise<void> {
  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  const typedApp = app.withTypeProvider<ZodTypeProvider>();

  typedApp.get(
    "/drivers",
    {
      schema: {
        tags: ["Drivers"],
        summary: "List all Formula 1 drivers",
        response: {
          200: driverSchema.array()
        }
      }
    },
    async (request, reply) => driverController.list(request, reply)
  );

  typedApp.get(
    "/drivers/:id",
    {
      schema: {
        tags: ["Drivers"],
        summary: "Get a driver by id",
        params: driverParamsSchema,
        response: {
          200: driverSchema,
          404: errorResponseSchema
        }
      }
    },
    async (request, reply) => driverController.getById(request, reply)
  );

  typedApp.post(
    "/drivers",
    {
      schema: {
        tags: ["Drivers"],
        summary: "Create a new Formula 1 driver",
        body: createDriverBodySchema,
        response: {
          201: driverSchema,
          400: errorResponseSchema,
          409: errorResponseSchema
        }
      }
    },
    async (request, reply) => driverController.create(request, reply)
  );
}
