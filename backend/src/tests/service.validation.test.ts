import { describe, expect, it } from "vitest";
import { validateServiceInput } from "../modules/services/service.validation";

describe("service validation", () => {
  it("elfogadja a helyes szerviz adatokat", () => {
    const result = validateServiceInput({
      vehicle_id: 1,
      service_date: "2026-03-15",
      description: "Olajcsere és szűrőcsere",
      mileage: 145000,
      cost: 48000,
      workshop: "Kovács Autószerviz",
    });

    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it("hibát ad vissza érvénytelen adatok esetén", () => {
    const result = validateServiceInput({
      vehicle_id: 0,
      service_date: "2026.03.15",
      description: "ab",
      mileage: -10,
      cost: -500,
      workshop: "A",
    });

    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThanOrEqual(5);
  });
});
