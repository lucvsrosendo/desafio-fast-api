import { describe, expect, it } from "vitest";

import { AppError } from "../../../../src/shared/errors/app-error.js";
import { InMemoryDriverRepository } from "../../../../src/modules/drivers/repositories/in-memory-driver-repository.js";
import { DriverService } from "../../../../src/modules/drivers/services/driver-service.js";

describe("DriverService", () => {
  it("creates a new driver when code is unique", async () => {
    const repository = new InMemoryDriverRepository([]);
    const service = new DriverService(repository);

    const driver = await service.createDriver({
      fullName: "Ayrton Senna",
      code: "SEN",
      nationality: "Brazil",
      team: "McLaren",
      championships: 3
    });

    expect(driver).toMatchObject({
      id: "1",
      fullName: "Ayrton Senna",
      code: "SEN"
    });
  });

  it("throws conflict when driver code already exists", async () => {
    const repository = new InMemoryDriverRepository([
      {
        id: "1",
        fullName: "Ayrton Senna",
        code: "SEN",
        nationality: "Brazil",
        team: "McLaren",
        championships: 3
      }
    ]);
    const service = new DriverService(repository);

    await expect(() =>
      service.createDriver({
        fullName: "Bruno Senna",
        code: "SEN",
        nationality: "Brazil",
        team: "Williams",
        championships: 0
      })
    ).rejects.toBeInstanceOf(AppError);
  });
});
