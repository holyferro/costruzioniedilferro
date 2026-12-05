# 016 Archivio Realizzazioni

**Dipende da**: 008, 005. **Modello**: Sonnet. **File**: `astro/src/pages/realizzazioni.astro`, `astro/src/components/sections/realizzazioni/`.

## Lavoro

- LavoriHero, LavoriManifesto, griglia (oggi `ProgettiGrid`) con filtro per Categoria, modale (oggi `ProgettoModal`) in vanilla con `<dialog>` o `Overlay` del 007, stato vuoto.
- Nomi nuovi: `RealizzazioniGrid`, `RealizzazioneModal`.
- Redirect `/progetti` → `/realizzazioni` permanente (file di config Vercel dentro `astro/`).

## Fatto quando

Confronto visivo sotto soglia a griglia, con un filtro attivo e a modale aperta. Modale: Esc, focus trap, scroll bloccato.
