# 010 Home: Pianta interattiva

**Dipende da**: 008. **Modello**: Sonnet. **File**: `astro/src/components/sections/home/PiantaSoluzioni.astro`, `PiantaDisegno.astro`, `piantaPopover.ts` (+ test).

## Obiettivo

`PiantaSoluzioni` + `PiantaDisegno` in vanilla, stesso comportamento su mouse e touch.

## Lavoro

- Dati da `content-data/piantaPontecchio.ts`.
- Popover: posizione calcolata da `piantaPopover.ts` (portato con il test), secondo tap sul marker chiude la card (fix del commit aef81ca), Esc e clic fuori chiudono.
- Verificare i tocchi veri con `scripts/mobile.mjs` (WebKit, emulazione iPhone) adattato all'URL Astro.

## Fatto quando

- Confronto visivo sotto soglia a card chiusa e con una card aperta.
- Report dei tocchi su WebKit: apri, secondo tap chiude, cambio marker.
