import { pool } from "../../config/db";
import { InspectionInput } from "./inspection.validation";

export async function findAllInspections(vehicleId?: number) {
  if (vehicleId !== undefined) {
    const result = await pool.query(
      "SELECT * FROM inspections WHERE vehicle_id = $1 ORDER BY valid_until DESC",
      [vehicleId],
    );
    return result.rows;
  }
  const result = await pool.query(
    "SELECT * FROM inspections ORDER BY valid_until DESC",
  );
  return result.rows;
}

export async function findExpiringInspections(days = 30) {
  const result = await pool.query(
    `SELECT i.*, v.license_plate, v.make, v.model, v.owner_name
     FROM inspections i
     JOIN vehicles v ON v.id = i.vehicle_id
     WHERE i.valid_until <= CURRENT_DATE + ($1 * INTERVAL '1 day')
     ORDER BY i.valid_until ASC`,
    [days],
  );
  return result.rows;
}

export async function findInspectionById(id: number) {
  const result = await pool.query("SELECT * FROM inspections WHERE id = $1", [
    id,
  ]);
  return result.rows[0] ?? null;
}

export async function createInspection(input: InspectionInput) {
  const result = await pool.query(
    `INSERT INTO inspections (vehicle_id, inspection_date, valid_until, passed, notes)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [
      input.vehicle_id,
      input.inspection_date,
      input.valid_until,
      input.passed ?? true,
      input.notes?.trim() ?? null,
    ],
  );
  return result.rows[0];
}

export async function updateInspection(id: number, input: InspectionInput) {
  const result = await pool.query(
    `UPDATE inspections
     SET vehicle_id = $1, inspection_date = $2, valid_until = $3, passed = $4, notes = $5
     WHERE id = $6
     RETURNING *`,
    [
      input.vehicle_id,
      input.inspection_date,
      input.valid_until,
      input.passed ?? true,
      input.notes?.trim() ?? null,
      id,
    ],
  );
  return result.rows[0] ?? null;
}

export async function deleteInspection(id: number): Promise<boolean> {
  const result = await pool.query("DELETE FROM inspections WHERE id = $1", [
    id,
  ]);
  return (result.rowCount ?? 0) > 0;
}
