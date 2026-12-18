## Why
Closes #<issue-szám>

## What changed
- 

## How to verify
1. `cd backend && npm run lint && npm run format:check && npm run test:run`
2. `docker compose config`
3. `docker compose up --build -d`
4. `curl http://localhost:3000/health`

## Review focus
- Megfelelés a 2. heti acceptance criteria-knak és a 4. heti API contractnak
- Modulhatárok és üzleti validáció helye
- Nincs commitolt secret vagy felesleges fájl

## Checklist
- [ ] Self-review elvégezve (`Files changed`)
- [ ] Linter, formatter és build sikeres
- [ ] Unit tesztek zöldek
- [ ] Dokumentáció frissítve (ha szükséges)
- [ ] Nincs secret vagy lokális `.env` a PR-ban