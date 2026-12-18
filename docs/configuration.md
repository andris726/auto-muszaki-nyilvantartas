# Konfiguráció és Secrets

## Környezeti változók (`.env`)

A projekt gyökerében található `.env.example` fájl alapján kell létrehozni a lokális `.env` fájlt (amely `.gitignore`-ban szerepel, így nem kerül fel GitHubra):

- `PORT` – Backend szerver portja (alapértelmezett: `3000`)
- `POSTGRES_DB` – PostgreSQL adatbázis neve
- `POSTGRES_USER` – PostgreSQL adatbázis felhasználónév

```bash
cp .env.example .env
```

## Docker Secrets

Az adatbázis jelszava nem a `.env` fájlban, hanem külön secret fájlban tárolódik (Git által ignorálva):

- **Elérési út:** `secrets/db_password.txt`
- **Létrehozás:**

```bash
mkdir -p secrets
printf "FejlesztoiTitkosJelszo2026!" > secrets/db_password.txt
```

## Indítás ellenőrzése

```bash
docker compose up --build -d
```

Ha a `backend/db/init.sql` változik, az adatbázis újrainicializálásához:

```bash
docker compose down -v
docker compose up --build -d
```
