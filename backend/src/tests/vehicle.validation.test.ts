import { describe, expect, it } from "vitest";
import { validateVehicleInput } from "../modules/vehicles/vehicle.validation";

describe("validateVehicleInput", () => {
  it("elfogadja a helyes jármű adatokat", () => {
    const result = validateVehicleInput({
      license_plate: "ABC-123",
      vin: "WVWZZZ1JZ3W386752",
      make: "Volkswagen",
      model: "Golf",
      year: 2018,
      owner_name: "Kovács János",
    });

    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it("elutasítja a hibás rendszámot és rövid VIN-t", () => {
    const result = validateVehicleInput({
      license_plate: "123-ABC",
      vin: "ROVIDVIN",
      make: "Opel",
      model: "Astra",
      year: 2015,
      owner_name: "Nagy Anna",
    });

    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThanOrEqual(2);
  });
});
