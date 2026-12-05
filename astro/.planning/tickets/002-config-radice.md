# 002 Ritocchi config radice

**Dipende da**: niente. **Modello**: Sonnet. **Merge**: utente. **File**: `eslint.config.mjs`, `.prettierignore`, `tsconfig.json`, `.github/workflows/check.yml`, `pnpm-workspace.yaml`, `vercel.json` o impostazioni equivalenti se servono.

## Obiettivo

Far convivere `astro/` con il sito Next senza cambiarne il comportamento.

## Lavoro

- `eslint`, `prettier`, `tsc` della radice ignorano `astro/`.
- `astro/` ha un suo `package.json` e lockfile: verificare che `pnpm install` nella radice non lo assorba come workspace (o dichiararlo esplicitamente, scegliendo la via con meno modifiche).
- Job CI separato `check-astro`: `pnpm --dir astro install --frozen-lockfile && pnpm --dir astro check`, attivo solo quando esiste `astro/package.json`.
- Il deploy Vercel del sito Next non deve ricostruire per modifiche solo in `astro/` (Ignored Build Step) se si può fare senza toccare il codice Next; altrimenti annotarlo e lasciarlo.

## Fatto quando

- `pnpm check` della radice passa identico a prima.
- Build Next identica: stesso output di `pnpm build` prima e dopo.
- Diff limitato ai file elencati.
