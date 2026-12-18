# Adatmodell, Traceability és Design

## Adatmodell (Relációs séma)
- **`vehicles`**: `id` (PK), `license_plate` (UNIQUE), `vin`, `make`, `model`, `year`, `owner_name`, `created_at`
- **`services`**: `id` (PK), `vehicle_id` (FK -> `vehicles.id` ON DELETE CASCADE), `service_date`, `description`, `mileage`, `cost`, `workshop`, `created_at`
- **`inspections`**: `id` (PK), `vehicle_id` (FK -> `vehicles.id` ON DELETE CASCADE), vizsga dátuma, lejárat, eredmény, megjegyzés

## Traceability mátrix

| Követelmény | Modul / Végpont | Teszt |
| --- | --- | --- |
| US-01 (Jármű CRUD) | `modules/vehicles/` (`/api/vehicles`) | `vehicle.validation.test.ts` |
| US-02 (Jármű keresés) | `vehicle.filter.ts` (`GET /api/vehicles?search=`) | `vehicle.filter.test.ts` |
| US-03 (Műszaki vizsgák) | `modules/inspections/` (`/api/inspections`) | `inspection.validation.test.ts` |
| US-04 (Szervizek) | `modules/services/` (`/api/services`) | `service.validation.test.ts` |
