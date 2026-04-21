import { AppError } from "../../../shared/errors/app-error.js";
import type { Driver } from "../entities/driver.js";
import type { CreateDriverBody } from "../schemas/driver-schema.js";
import type { DriverRepository } from "../repositories/driver-repository.js";

export class DriverService {
  constructor(private readonly driverRepository: DriverRepository) {}

  async listDrivers(): Promise<Driver[]> {
    return this.driverRepository.findAll();
  }

  async getDriverById(id: string): Promise<Driver> {
    const driver = await this.driverRepository.findById(id);

    if (!driver) {
      throw new AppError("Driver not found", 404, "DRIVER_NOT_FOUND");
    }

    return driver;
  }

  async createDriver(input: CreateDriverBody): Promise<Driver> {
    const existingDriver = await this.driverRepository.findByCode(input.code);

    if (existingDriver) {
      throw new AppError(
        "A driver with this code already exists",
        409,
        "DRIVER_CODE_CONFLICT"
      );
    }

    return this.driverRepository.create(input);
  }
}
