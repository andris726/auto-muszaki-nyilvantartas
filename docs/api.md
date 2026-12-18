# API Dokumentáció – Autó Műszaki Nyilvántartás

Alap URL (lokális fejlesztés / Docker): `http://localhost:3000`

Minden kérés és válasz `application/json` formátumú.

---

## Healthcheck

### `GET /health`
Ellenőrzi, hogy a backend szerver fut-e.

**Válasz (`200 OK`):**
```json
{
  "status": "ok"
}
