import type { Driver } from "../entities/driver.js";

export interface CreateDriverInput {
  fullName: string;
  code: string;
  nationality: string;
  team: string;
  championships: number;
}

export interface DriverRepository {
  findAll(): Promise<Driver[]>;
  findById(id: string): Promise<Driver | null>;
  findByCode(code: string): Promise<Driver | null>;
  create(input: CreateDriverInput): Promise<Driver>;
}
