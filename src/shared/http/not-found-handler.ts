import type { FastifyReply, FastifyRequest } from "fastify";

export function notFoundHandler(
  request: FastifyRequest,
  reply: FastifyReply
): void {
  reply.status(404).send({
    message: `Route ${request.method} ${request.url} not found`,
    code: "ROUTE_NOT_FOUND"
  });
}
