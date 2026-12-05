# 019 Script di ingresso foto

**Dipende da**: 003. **Modello**: Sonnet. **File**: `astro/scripts/prepara-foto.mjs` (+ test).

## Obiettivo

Ogni foto che entra nel repo è ridimensionata, in WebP e senza metadati.

## Lavoro

- `node astro/scripts/prepara-foto.mjs <input...> --out <cartella>`: lato lungo massimo 2400 px, WebP qualità 82, rotazione EXIF applicata, poi tutti i metadati rimossi (GPS compreso). Usa `sharp`.
- Nomi file in kebab-case senza accenti.
- Rifiuta immagini sotto 800 px di lato lungo con un messaggio chiaro.

## Fatto quando

Test con una foto con GPS: l'output non ha EXIF, ha l'orientamento giusto e rispetta le dimensioni.
