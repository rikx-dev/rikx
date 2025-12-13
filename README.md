# Fraktsioonide tahvel (FiveM)

Lihtne NUI-põhine tahvel, mis kuvab serveri fraktsioonid, loosungid ja liikmed koos töötamise olekuga. Ava käsuga `/fraktsioonid` või kiirklahviga F6.

## Paigaldus
1. Kopeeri kaust `faction_board` oma serveri `resources` kataloogi.
2. Lisa `server.cfg` faili rida:
   ```cfg
   ensure faction_board
   ```
3. Käivita server või tee ressurss uuesti lahti, et tahvel avaneks.

## Kasutamine
- Ava tahvel käsuga `/fraktsioonid` või nupuga F6 (muudetav failis `config.lua`).
- Akent saab sulgeda nupust "Sulge" või vajutades Escape.
- Nupust "Värskenda" küsitakse värskeim fraktsioonide info (statiline `config.lua` põhjal).

## Kohandamine
- Muuda käsunime, kiirklahvi ja fraktsioonide nimekirja failis `faction_board/config.lua`.
- Lisage või eemaldage liikmeid muutes `members` massiivi. `onDuty = true` märgib mängija töötavaks.
- NUI kujundust saab muuta failis `faction_board/web/style.css` ja sisu ülesehitust failis `faction_board/web/app.js`.
