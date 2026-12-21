# outline-ce.hu

Az Outline Central Europe Kft. honlapja (www.outline-ce.hu). Statikus Astro-oldal, amelyet a
Cloudflare Workers (ADAM fiók, `outline-ce-hu` Worker) szolgál ki. Szerveroldali kód nem fut.

## Tartalom forrása

A tartalom a korábbi Odoo-honlapról (website id 1) és az Odoo cégadataiból (res.company id 1) jön,
2026-12-21-i állapot. A régi DotRoll-tárhelyről (`wbnknk`) semmilyen kód nem került át.

## Parancsok

| Parancs           | Mit csinál                                    |
| ----------------- | --------------------------------------------- |
| `npm install`     | Függőségek telepítése                          |
| `npm run dev`     | Fejlesztői szerver: `localhost:4321`           |
| `npm run build`   | Statikus build a `./dist/` mappába             |
| `npm run check`   | Build + `wrangler deploy --dry-run`            |
| `npm run deploy`  | Kitelepítés a Cloudflare-re                    |

## Átirányítások

A `public/_redirects` a régi Odoo-címeket kezeli: a `/cookie-policy` az `/adatkezeles` oldalra megy,
az Odoo ügyfélportál és rendszerútvonalak (`/my`, `/web`, `/odoo`, `/report`, `/mail`, `/helpdesk`)
az `adamgroup.odoo.com`-ra.
