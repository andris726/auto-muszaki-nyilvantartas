import { describe, expect, it } from "vitest";
import {
  buildVehicleSearchQuery,
  parseVehicleFilter,
} from "../modules/vehicles/vehicle.filter";

describe("vehicle search and filter", () => {
  it("helyesen feldolgozza a query paramétereket", () => {
    const filter = parseVehicleFilter({
      search: "  ABC-123 ",
      make: "Volkswagen",
      year: "2018",
    });

    expect(filter).toEqual({
      search: "ABC-123",
      make: "Volkswagen",
      year: 2018,
    });
  });

  it("figyelmen kívül hagyja az üres vagy hibás szűrőket", () => {
    const filter = parseVehicleFilter({
      search: "   ",
      year: "nem-szam",
    });

    expect(filter).toEqual({});
  });

  it("paraméterezett SQL lekérdezést épít a szűrőkből", () => {
    const { text, values } = buildVehicleSearchQuery({
      search: "Golf",
      year: 2018,
    });

    expect(text).toContain("WHERE");
    expect(text).toContain("ILIKE $1");
    expect(text).toContain("year = $2");
    expect(values).toEqual(["%Golf%", 2018]);
  });
});
