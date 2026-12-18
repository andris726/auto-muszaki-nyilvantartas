# Követelmények, User Story-k és NFR-ek

## Funkcionális követelmények (User Story-k)
- **US-01 (Járművek kezelése):** Felhasználóként szeretnék járműveket felvenni, módosítani, listázni és törölni, hogy naprakész nyilvántartásom legyen.
- **US-02 (Jármű keresés és szűrés):** Felhasználóként szeretnék rendszám, márka, típus, tulajdonos vagy évjárat alapján keresni, hogy gyorsan megtaláljak egy autót.
- **US-03 (Műszaki vizsgák):** Felhasználóként szeretném rögzíteni és követni a műszaki vizsgák dátumát és lejáratát.
- **US-04 (Szerviztörténet):** Felhasználóként szeretném járművenként rögzíteni és visszakeresni a szervizeket (dátum, km-állás, költség, műhely).

## Nem funkcionális követelmények (NFR)
- **NFR-01 (Hordozhatóság):** Az alkalmazás Docker Compose segítségével egyetlen paranccsal indítható.
- **NFR-02 (Biztonság):** Érzékeny adatok (adatbázis-jelszó, `.env`) nem kerülhetnek verziókezelésbe.
- **NFR-03 (Karbantarthatóság):** Moduláris backend felépítés (`routes`, `repository`, `validation`), automatizált linter és unit tesztek.
