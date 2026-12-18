import { describe, expect, it } from "vitest";
import { validateInspectionInput } from "../modules/inspections/inspection.validation";

describe("inspection validation", () => {
  it("elfogadja a helyes műszaki vizsga adatokat", () => {
    const result = validateInspectionInput({
      vehicle_id: 1,
      inspection_date: "2026-01-10",
      valid_until: "2028-01-10",
      passed: true,
      notes: "Minden rendben",
    });

    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it("elutasítja, ha a lejárat korábbi, mint a vizsga dátuma", () => {
    const result = validateInspectionInput({
      vehicle_id: 1,
      inspection_date: "2026-05-10",
      valid_until: "2026-01-10",
    });

    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });
});
