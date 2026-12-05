# 005 Export Sanity e Content Collections

**Dipende da**: 003. **Modello**: Sonnet. **File**: `astro/scripts/export-sanity.mjs`, `astro/src/content.config.ts`, `astro/src/content/news/`, `astro/src/content/realizzazioni/`, `astro/src/lib/realizzazioni/`.

## Obiettivo

News e Realizzazioni come file Markdown nel repo, validati in build.

## Lavoro

- Schema Zod per `news` e `realizzazioni` che copre tutti i campi usati dalle pagine (vedi `sanity/schemas/*.ts` e `sanity/lib/queries.ts`).
  - News: niente `readTime` (calcolato in build dal numero di parole) e `author` facoltativo con default "Redazione Edilferro". Il campo `category` si chiama `rubrica` (lista chiusa di 7, vedi GLOSSARY).
  - Realizzazioni: `categoria` dall'unica lista `CATEGORIE` (`lib/realizzazioni/model.ts` copiato in `astro/src/lib/realizzazioni/`), `inEvidenza`, `ordine`.
- Struttura: una cartella per voce, `src/content/news/<slug>/index.md` con le sue immagini accanto.
- Corpo news in Markdown semplice. Conversione da Portable Text: primo paragrafo = lead (stile `lead` di Sanity → primo paragrafo; se il lead non era primo, segnalarlo nel report); immagini `![alt](file.webp "didascalia")`; H2/H3, citazioni, elenchi, grassetto, corsivo, link.
- Script di export rilanciabile e idempotente: legge Sanity con le credenziali di `.env.local` (mai committate), scarica le immagini originali, le passa dallo script del 019 se già pronto (altrimenti resize 2400 px, WebP, metadati rimossi), sovrascrive i file. Stampa conteggi per tipo.
- Funzioni di lettura in `astro/src/lib/` equivalenti a `getRealizzazioni`, `getRealizzazioniInEvidenza` e alla lista news.

## Fatto quando

- Il numero di voci esportate coincide con quello in Sanity (riportato nel report).
- `astro build` fallisce se un frontmatter è sbagliato (provato con un file rotto, poi rimosso).
- Nessuna immagine esportata contiene EXIF (verifica nello script).
