import { buildVehicleSearchQuery, VehicleFilter } from "./vehicle.filter";
import { pool } from "../../config/db";
import { CreateVehicleInput, Vehicle } from "./vehicle.types";

export async function findAllVehicles(): Promise<Vehicle[]> {
  const result = await pool.query<Vehicle>(
    "SELECT * FROM vehicles ORDER BY id DESC",
  );
  return result.rows;
}

export async function findVehicleById(id: number): Promise<Vehicle | null> {
  const result = await pool.query<Vehicle>(
    "SELECT * FROM vehicles WHERE id = $1",
    [id],
  );
  return result.rows[0] ?? null;
}

export async function createVehicle(
  input: CreateVehicleInput,
): Promise<Vehicle> {
  const result = await pool.query<Vehicle>(
    `INSERT INTO vehicles (license_plate, vin, make, model, year, owner_name)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [
      input.license_plate.trim().toUpperCase(),
      input.vin.trim().toUpperCase(),
      input.make.trim(),
      input.model.trim(),
      input.year,
      input.owner_name.trim(),
    ],
  );
  return result.rows[0];
}

export async function updateVehicle(
  id: number,
  input: CreateVehicleInput,
): Promise<Vehicle | null> {
  const result = await pool.query<Vehicle>(
    `UPDATE vehicles
     SET license_plate = $1, vin = $2, make = $3, model = $4, year = $5, owner_name = $6
     WHERE id = $7
     RETURNING *`,
    [
      input.license_plate.trim().toUpperCase(),
      input.vin.trim().toUpperCase(),
      input.make.trim(),
      input.model.trim(),
      input.year,
      input.owner_name.trim(),
      id,
    ],
  );
  return result.rows[0] ?? null;
}

export async function deleteVehicle(id: number): Promise<boolean> {
  const result = await pool.query("DELETE FROM vehicles WHERE id = $1", [id]);
  return (result.rowCount ?? 0) > 0;
}

export async function searchVehicles(filter: VehicleFilter) {
  const { text, values } = buildVehicleSearchQuery(filter);
  const result = await pool.query(text, values);
  return result.rows;
}
