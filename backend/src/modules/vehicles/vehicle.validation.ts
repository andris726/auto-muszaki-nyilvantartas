import { CreateVehicleInput } from "./vehicle.types";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

const LICENSE_PLATE_REGEX = /^[A-Z]{3}-\d{3}$|^[A-Z]{4}-\d{3}$/;
const VIN_REGEX = /^[A-HJ-NPR-Z0-9]{17}$/;

export function validateVehicleInput(
  data: Partial<CreateVehicleInput>,
): ValidationResult {
  const errors: string[] = [];

  if (
    !data.license_plate ||
    !LICENSE_PLATE_REGEX.test(data.license_plate.trim().toUpperCase())
  ) {
    errors.push("Érvénytelen rendszám formátum (pl. ABC-123 vagy AAAA-123).");
  }

  if (!data.vin || !VIN_REGEX.test(data.vin.trim().toUpperCase())) {
    errors.push(
      "Az alvázszámnak (VIN) pontosan 17 érvényes karakterből kell állnia.",
    );
  }

  if (!data.make || data.make.trim().length < 2) {
    errors.push("A gyártmány megadása kötelező (min. 2 karakter).");
  }

  if (!data.model || data.model.trim().length < 1) {
    errors.push("A típus megadása kötelező.");
  }

  const currentYear = new Date().getFullYear();
  if (
    typeof data.year !== "number" ||
    data.year < 1900 ||
    data.year > currentYear + 1
  ) {
    errors.push(`A gyártási év 1900 és ${currentYear + 1} között lehet.`);
  }

  if (!data.owner_name || data.owner_name.trim().length < 2) {
    errors.push("A tulajdonos neve kötelező (min. 2 karakter).");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
