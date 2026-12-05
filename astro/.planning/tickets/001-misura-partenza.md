# 001 Misura di partenza Lighthouse

**Dipende da**: niente. **Modello**: Sonnet. **File**: `astro/.planning/baseline.md`, `astro/scripts/lighthouse.mjs`.

## Obiettivo

Fissare il numero da battere: Lighthouse mobile del sito Next in produzione Vercel.

## Lavoro

- Script che lancia Lighthouse (preset mobile, 3 run, mediana) su: `/`, `/servizi`, `/realizzazioni`, `/azienda`, `/certificazioni`, `/contatti`, `/news`, un articolo `/news/[slug]`.
- Lo stesso script deve poter puntare a un'altra base URL (servirà per Astro nel 021).
- Registra per pagina: Performance, LCP, TBT, CLS, JS trasferito (KB), peso totale.

## Fatto quando

- `baseline.md` contiene la tabella con data, URL base e commit di `main` misurato.
- Lo script gira con `node astro/scripts/lighthouse.mjs <baseUrl>`.
