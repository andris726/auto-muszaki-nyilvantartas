import { pool } from "../../config/db";
import { ServiceInput } from "./service.validation";

export async function findAllServices(vehicleId?: number) {
  if (vehicleId !== undefined) {
    const result = await pool.query(
      "SELECT * FROM services WHERE vehicle_id = $1 ORDER BY service_date DESC, id DESC",
      [vehicleId],
    );
    return result.rows;
  }

  const result = await pool.query(
    "SELECT * FROM services ORDER BY service_date DESC, id DESC",
  );
  return result.rows;
}

export async function findServiceById(id: number) {
  const result = await pool.query("SELECT * FROM services WHERE id = $1", [id]);
  return result.rows[0] ?? null;
}

export async function createService(input: ServiceInput) {
  const result = await pool.query(
    `INSERT INTO services (vehicle_id, service_date, description, mileage, cost, workshop)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [
      input.vehicle_id,
      input.service_date.trim(),
      input.description.trim(),
      input.mileage,
      input.cost,
      input.workshop.trim(),
    ],
  );
  return result.rows[0];
}

export async function updateService(id: number, input: ServiceInput) {
  const result = await pool.query(
    `UPDATE services
     SET vehicle_id = $1, service_date = $2, description = $3, mileage = $4, cost = $5, workshop = $6
     WHERE id = $7
     RETURNING *`,
    [
      input.vehicle_id,
      input.service_date.trim(),
      input.description.trim(),
      input.mileage,
      input.cost,
      input.workshop.trim(),
      id,
    ],
  );
  return result.rows[0] ?? null;
}

export async function deleteService(id: number): Promise<boolean> {
  const result = await pool.query("DELETE FROM services WHERE id = $1", [id]);
  return (result.rowCount ?? 0) > 0;
}
