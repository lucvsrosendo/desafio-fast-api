import type { Driver } from "../entities/driver.js";
import { driverSeed } from "../data/drivers.seed.js";
import type {
  CreateDriverInput,
  DriverRepository
} from "./driver-repository.js";

export class InMemoryDriverRepository implements DriverRepository {
  private readonly drivers: Driver[];

  constructor(seed: Driver[] = driverSeed) {
    this.drivers = [...seed];
  }

  async findAll(): Promise<Driver[]> {
    return [...this.drivers];
  }

  async findById(id: string): Promise<Driver | null> {
    return this.drivers.find((driver) => driver.id === id) ?? null;
  }

  async findByCode(code: string): Promise<Driver | null> {
    return (
      this.drivers.find(
        (driver) => driver.code.toLowerCase() === code.toLowerCase()
      ) ?? null
    );
  }

  async create(input: CreateDriverInput): Promise<Driver> {
    const driver: Driver = {
      id: (this.drivers.length + 1).toString(),
      ...input
    };

    this.drivers.push(driver);
    return driver;
  }
}
