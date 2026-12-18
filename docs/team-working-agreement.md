# Csapat munkamegállapodás és Definition of Done (DoD)

## Csapattagok és szerepkörök
- **1. tag:** Projekt skeleton, Docker + PostgreSQL infrastruktúra, `vehicles` CRUD és keresés/szűrés
- **2. tag:** `inspections` (műszaki vizsgák) modul és GitHub Actions CI
- **3. tag:** `services` (szerviztörténet) modul, API- és projektdokumentáció

## Git és munkafolyamat
- A `main` ág védett, közvetlen push nem engedélyezett.
- Minden feladat külön branch-en készül (`feat/...`, `fix/...`, `docs/...`, `chore/...`).
- Commit üzenetek Conventional Commits formátumban (`feat(...)`, `fix(...)`, `docs(...)`).
- Minden Pull Requesthez legalább **1 csapattárs jóváhagyása (Approve)** szükséges merge előtt.

## Definition of Done (DoD)
- A kód megfelel a Prettier (`npm run format`) és ESLint (`npm run lint`) szabályoknak.
- A TypeScript fordítás (`npm run build`) hibamentes.
- A unit tesztek (`npm run test:run`) zölden lefutnak.
- A PR leírása hivatkozik a kapcsolódó Issue-ra, és a kártya átkerült a `Done` oszlopba.
