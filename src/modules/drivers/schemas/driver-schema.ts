import { z } from "zod";

export const driverParamsSchema = z.object({
  id: z.string().min(1)
});

export const createDriverBodySchema = z.object({
  fullName: z.string().min(3).max(120),
  code: z.string().length(3).toUpperCase(),
  nationality: z.string().min(2).max(60),
  team: z.string().min(2).max(80),
  championships: z.number().int().min(0).max(20)
});

export const driverSchema = z.object({
  id: z.string(),
  fullName: z.string(),
  code: z.string(),
  nationality: z.string(),
  team: z.string(),
  championships: z.number().int()
});

export const errorResponseSchema = z.object({
  message: z.string(),
  code: z.string()
});

export type CreateDriverBody = z.infer<typeof createDriverBodySchema>;
