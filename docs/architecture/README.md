# Architektúra (C4, Dinamikus nézet, ADR)

## Rendszeráttekintés (C4 – Konténer szint)
- **Kliens (Böngésző / API kliens):** HTTP/JSON kéréseket küld a backend felé (`http://localhost:3000`).
- **Backend API (Node.js + Express + TypeScript):** Üzleti logika, bemenet-validáció, REST végpontok (`/api/vehicles`, `/api/services`, `/api/inspections`).
- **Adatbázis (PostgreSQL 16):** Relációs adattárolás Docker konténerben, `db/init.sql` inicializálással.

## Dinamikus nézet (Példa: Új szerviz rögzítése)
1. Kliens elküldi: `POST /api/services` (JSON payload).
2. `service.routes.ts` fogadja a kérést és meghívja a `validateServiceInput()` függvényt.
3. Validációs hiba esetén `400 Bad Request` válasz érkezik.
4. Sikeres validáció esetén a `service.repository.ts` beszúrja a rekordot a PostgreSQL adatbázisba és `201 Created` választ ad vissza.

## Architektúrális döntések (ADR)
- **ADR-01:** TypeScript + Express használata a típusbiztonság és gyors fejlesztés érdekében.
- **ADR-02:** PostgreSQL adatbázis `ON DELETE CASCADE` kapcsolatokkal az adatkonzisztencia megőrzésére.
- **ADR-03:** Docker Secrets (`secrets/db_password.txt`) használata a jelszavak biztonságos kezelésére.
