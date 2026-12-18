export interface VehicleFilter {
  search?: string;
  make?: string;
  year?: number;
}

export function parseVehicleFilter(
  query: Record<string, unknown>,
): VehicleFilter {
  const filter: VehicleFilter = {};

  if (typeof query.search === "string" && query.search.trim().length > 0) {
    filter.search = query.search.trim();
  }

  if (typeof query.make === "string" && query.make.trim().length > 0) {
    filter.make = query.make.trim();
  }

  if (typeof query.year === "string" && /^\d{4}$/.test(query.year.trim())) {
    filter.year = Number(query.year.trim());
  }

  return filter;
}

export function buildVehicleSearchQuery(filter: VehicleFilter): {
  text: string;
  values: (string | number)[];
} {
  const conditions: string[] = [];
  const values: (string | number)[] = [];

  if (filter.search) {
    values.push(`%${filter.search}%`);
    const idx = values.length;
    conditions.push(
      `(license_plate ILIKE $${idx} OR vin ILIKE $${idx} OR make ILIKE $${idx} OR model ILIKE $${idx} OR owner_name ILIKE $${idx})`,
    );
  }

  if (filter.make) {
    values.push(filter.make);
    conditions.push(`make ILIKE $${values.length}`);
  }

  if (filter.year !== undefined) {
    values.push(filter.year);
    conditions.push(`year = $${values.length}`);
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
  const text = `SELECT * FROM vehicles ${whereClause} ORDER BY id DESC`;

  return { text, values };
}
