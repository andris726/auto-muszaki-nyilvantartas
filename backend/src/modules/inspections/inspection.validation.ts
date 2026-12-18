export interface InspectionInput {
  vehicle_id: number;
  inspection_date: string;
  valid_until: string;
  passed?: boolean;
  notes?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export function validateInspectionInput(body: unknown): ValidationResult {
  const errors: string[] = [];
  if (!body || typeof body !== "object") {
    return { valid: false, errors: ["Érvénytelen kérés törzs."] };
  }

  const input = body as Partial<InspectionInput>;

  if (
    typeof input.vehicle_id !== "number" ||
    !Number.isInteger(input.vehicle_id) ||
    input.vehicle_id <= 0
  ) {
    errors.push("A vehicle_id kötelező pozitív egész szám.");
  }

  if (
    typeof input.inspection_date !== "string" ||
    !DATE_REGEX.test(input.inspection_date)
  ) {
    errors.push("Az inspection_date kötelező YYYY-MM-DD formátumban.");
  }

  if (
    typeof input.valid_until !== "string" ||
    !DATE_REGEX.test(input.valid_until)
  ) {
    errors.push("A valid_until kötelező YYYY-MM-DD formátumban.");
  }

  if (
    typeof input.inspection_date === "string" &&
    typeof input.valid_until === "string" &&
    DATE_REGEX.test(input.inspection_date) &&
    DATE_REGEX.test(input.valid_until) &&
    input.valid_until < input.inspection_date
  ) {
    errors.push("Az érvényesség vége nem lehet korábbi, mint a vizsga dátuma.");
  }

  if (input.passed !== undefined && typeof input.passed !== "boolean") {
    errors.push("A passed mező csak igaz/hamis (boolean) lehet.");
  }

  return { valid: errors.length === 0, errors };
}
