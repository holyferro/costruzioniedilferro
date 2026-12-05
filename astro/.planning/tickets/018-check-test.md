# 018 Check e test della versione Astro

**Dipende da**: 009–017. **Modello**: Sonnet. **File**: `astro/scripts/`, `astro/package.json`.

## Lavoro

- Portare in `astro/` gli equivalenti di `check-compliance.mjs` (pattern vietati: embed esterni, font remoti, tracker), `check-contrast.mjs`, `check-layout.mjs` (Analytics, SpeedInsights, `lang="it"`, Header e Footer nel layout).
- Test portati: `model.test.ts`, `inkSweep.test.ts`, `piantaPopover.test.ts`, più quelli del 017.
- Nuovo controllo: nessun bundle JS di pagina contiene React.
- Confronto visivo completo (006) su tutte le rotte, risultato allegato.

## Fatto quando

`pnpm --dir astro check` verde in CI con tutti i controlli.
