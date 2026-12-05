# Misura di partenza Lighthouse (sito Next)

- **Data**: 2026-12-05
- **Commit di `main` misurato**: `f931dcb`
- **Base URL**: `http://localhost:3457`. **Misura LOCALE, non Vercel**: build di produzione (`pnpm build && pnpm start -p 3457`) dello stesso commit, sul Mac di sviluppo. Il deploy Vercel `costruzioniedilferro-q07yozpc4-alessandro-ferros-projects.vercel.app` risponde 302 al login SSO (Deployment Protection), che non si aggira.
- **Strumento**: `lighthouse@13.7.0` via `npx`, preset mobile di default (throttling simulato), solo categoria Performance, Chrome di sistema headless, 3 run per pagina, mediana per ogni metrica.
- **Comando**: `node astro/scripts/lighthouse.mjs http://localhost:3457`

| Pagina                   | Performance | LCP (s) | TBT (ms) | CLS   | JS (KB) | Peso totale (KB) |
| ------------------------ | ----------- | ------- | -------- | ----- | ------- | ---------------- |
| `/`                      | 99          | 2.03    | 4        | 0.000 | 257     | 1303             |
| `/servizi`               | 100         | 1.80    | 4        | 0.000 | 257     | 851              |
| `/realizzazioni`         | 99          | 1.95    | 3        | 0.000 | 257     | 1074             |
| `/azienda`               | 100         | 1.80    | 3        | 0.000 | 257     | 883              |
| `/certificazioni`        | 100         | 1.80    | 3        | 0.000 | 257     | 846              |
| `/contatti`              | 100         | 0.90    | 3        | 0.000 | 257     | 772              |
| `/news`                  | 100         | 1.05    | 4        | 0.000 | 257     | 880              |
| `/news/palestra-gramsci` | 98          | 2.33    | 4        | 0.000 | 301     | 864              |

## Note

- JS = byte trasferiti degli script (audit `resource-summary`); peso totale = `total-byte-weight`.
- Misura locale: niente CDN Vercel, niente latenza di rete reale (il throttling è simulato da Lighthouse), quindi i valori sono un riferimento per il confronto Next vs Astro sulla stessa macchina, non il numero di produzione. Per il confronto nel ticket 021 rimisurare Next e Astro con lo stesso metodo.
- La prima run su `/` può uscire molto peggiore (una prova singola ha dato 67, LCP 4.9 s, TBT 603 ms): è rumore di avvio a freddo, assorbito dalla mediana.
- Articolo usato: il primo linkato da `/news` (lo script lo cerca da solo).
