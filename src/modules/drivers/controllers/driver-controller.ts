import type { FastifyReply, FastifyRequest } from "fastify";

import type { DriverService } from "../services/driver-service.js";
import type {
  CreateDriverBody
} from "../schemas/driver-schema.js";

interface DriverParams {
  id: string;
}

export class DriverController {
  constructor(private readonly driverService: DriverService) {}

  async list(
    _request: FastifyRequest,
    reply: FastifyReply
  ): Promise<void> {
    const drivers = await this.driverService.listDrivers();
    reply.status(200).send(drivers);
  }

  async getById(
    request: FastifyRequest<{ Params: DriverParams }>,
    reply: FastifyReply
  ): Promise<void> {
    const driver = await this.driverService.getDriverById(request.params.id);
    reply.status(200).send(driver);
  }

  async create(
    request: FastifyRequest<{ Body: CreateDriverBody }>,
    reply: FastifyReply
  ): Promise<void> {
    const driver = await this.driverService.createDriver(request.body);
    reply.status(201).send(driver);
  }
}
