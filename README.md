# auto-muszaki-nyilvantartas

Az **Autó Műszaki Nyilvántartó** egy webalapú nyilvántartó és flottakövető rendszer, amely egyetlen központi felületen kezeli a járművek törzsadatait, tulajdonosi kapcsolatait, műszaki vizsgáinak érvényességét és szerviztörténetét.

## Csapattagok
- **Tag 1 (Backend, Adatmodell, Docker):** `András` (`andris726`)
- **Tag 2 (Követelmények, Műszaki modul, QA/TDD):** `Ádám` (`banyaiadam05`)
- **Tag 3 (Architektúra, OpenAPI/UI, Szerviz modul):** `Dominik` (`DMNK01`)

## Dokumentáció és projektkövetés
- **GitHub Project board:** `<https://github.com/users/andris726/projects/1>`
- [Csapat munkamegállapodás és DoD](docs/team-working-agreement.md)
- [Követelmények, User Story-k és NFR-ek](docs/requirements.md)
- [Architektúra (C4, Dinamikus nézet, ADR)](docs/architecture/README.md)
- [Adatmodell, Traceability és Design](docs/design/traceability.md)
- [API végpontok](docs/api/endpoints.md) és [OpenAPI szerződés](docs/api/openapi.yaml)
- [UI Wireframe-ek](docs/ui/wireframes.md)
- [Konfiguráció és Secrets](docs/configuration.md)
- [7. heti tesztlista](docs/testing/week-07-test-list.md)

## Gyors indítás (Docker Compose – reprodukálható környezet)

### Előfeltételek
- Docker Desktop / Docker Engine (`docker compose version`)
- Node.js 24 LTS (opcionális, lokális tesztfuttatáshoz)

### 1. Lokális konfiguráció és secret előkészítése
Valódi jelszó **nem** található a repositoryban. Hozd létre lokálisan a konfigurációs és secret fájlt:

```bash
cp .env.example .env
python3 -c "import secrets; print(secrets.token_urlsafe(24))" > secrets/db_password.txt
