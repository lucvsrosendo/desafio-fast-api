import type { FastifyReply, FastifyRequest } from "fastify";
import { ZodError } from "zod";

import { AppError } from "../errors/app-error.js";

export function errorHandler(
  error: Error,
  _request: FastifyRequest,
  reply: FastifyReply
): void {
  if (error instanceof AppError) {
    reply.status(error.statusCode).send({
      message: error.message,
      code: error.code
    });
    return;
  }

  if (error instanceof ZodError) {
    reply.status(400).send({
      message: "Validation failed",
      code: "VALIDATION_ERROR",
      issues: error.issues
    });
    return;
  }

  reply.status(500).send({
    message: "Internal server error",
    code: "INTERNAL_SERVER_ERROR"
  });
}
