# API végpontok

Alap URL: `http://localhost:3000`

## Healthcheck
- `GET /health` – Szerver állapotának ellenőrzése (`200 OK`)

## Járművek (`/api/vehicles`)
- `GET /api/vehicles` – Listázás és szűrés (`?search=`, `?make=`, `?year=`)
- `GET /api/vehicles/:id` – Egy jármű lekérdezése
- `POST /api/vehicles` – Új jármű felvétele
- `PUT /api/vehicles/:id` – Jármű adatainak módosítása
- `DELETE /api/vehicles/:id` – Jármű törlése (`204 No Content`)

## Szervizek (`/api/services`)
- `GET /api/services` – Szervizek listázása (`?vehicle_id=` szűréssel)
- `GET /api/services/:id` – Egy szerviz lekérdezése
- `POST /api/services` – Új szerviz rögzítése
- `PUT /api/services/:id` – Szerviz módosítása
- `DELETE /api/services/:id` – Szerviz törlése (`204 No Content`)

## Műszaki vizsgák (`/api/inspections`)
- `GET /api/inspections` – Műszaki vizsgák listázása
- `GET /api/inspections/:id` – Egy műszaki vizsga lekérdezése
- `POST /api/inspections` – Új műszaki vizsga rögzítése
- `PUT /api/inspections/:id` – Műszaki vizsga módosítása
- `DELETE /api/inspections/:id` – Műszaki vizsga törlése (`204 No Content`)
