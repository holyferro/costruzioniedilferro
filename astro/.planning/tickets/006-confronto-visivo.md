# 006 Confronto visivo Next vs Astro

**Dipende da**: 003. **Modello**: Sonnet. **File**: `astro/scripts/visual-diff.mjs`, `astro/.planning/visual-diff/` (output, in `.gitignore`).

## Obiettivo

Uno strumento che dice, pagina per pagina, quanto la versione Astro si discosta da Next.

## Lavoro

- Playwright (già nel repo): screenshot a pagina intera di due base URL (Next e Astro) per ogni rotta, a 375×812 e 1440×900, animazioni disattivate e `prefers-reduced-motion: reduce`, font caricati.
- Diff pixel con soglia configurabile (default 0,5% dei pixel), immagine di differenza salvata per ogni pagina sopra soglia.
- Uscita 1 se una pagina supera la soglia. Uso: `node astro/scripts/visual-diff.mjs --next <url> --astro <url> [--route /servizi]`.
- Una sola dipendenza nuova ammessa per il diff (es. `pixelmatch` + `pngjs`) se Playwright non basta.

## Fatto quando

- Confrontando Next con se stesso il risultato è 0 su tutte le rotte.
