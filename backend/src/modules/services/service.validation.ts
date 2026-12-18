export interface ServiceInput {
  vehicle_id: number;
  service_date: string;
  description: string;
  mileage: number;
  cost: number;
  workshop: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateServiceInput(data: unknown): ValidationResult {
  const errors: string[] = [];

  if (!data || typeof data !== "object") {
    return { valid: false, errors: ["Érvénytelen bemeneti adat."] };
  }

  const input = data as Record<string, unknown>;

  if (
    typeof input.vehicle_id !== "number" ||
    !Number.isInteger(input.vehicle_id) ||
    input.vehicle_id <= 0
  ) {
    errors.push("A vehicle_id pozitív egész szám kell legyen.");
  }

  if (
    typeof input.service_date !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(input.service_date.trim())
  ) {
    errors.push("A service_date ÉÉÉÉ-HH-NN formátumú kell legyen.");
  }

  if (
    typeof input.description !== "string" ||
    input.description.trim().length < 3
  ) {
    errors.push(
      "A leírás (description) legalább 3 karakter hosszú kell legyen.",
    );
  }

  if (
    typeof input.mileage !== "number" ||
    !Number.isInteger(input.mileage) ||
    input.mileage < 0
  ) {
    errors.push(
      "A kilométeróra-állás (mileage) nem negatív egész szám kell legyen.",
    );
  }

  if (
    typeof input.cost !== "number" ||
    !Number.isInteger(input.cost) ||
    input.cost < 0
  ) {
    errors.push("A költség (cost) nem negatív egész szám kell legyen.");
  }

  if (typeof input.workshop !== "string" || input.workshop.trim().length < 2) {
    errors.push(
      "A szerviz neve (workshop) legalább 2 karakter hosszú kell legyen.",
    );
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
