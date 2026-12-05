# 003 Scheletro Astro

**Dipende da**: 002. **Modello**: Sonnet. **File**: `astro/` (nuovo).

## Obiettivo

Progetto Astro vuoto, statico, con gli stessi standard del repo.

## Lavoro

- Ultima versione stabile di Astro, `output: "static"`, TypeScript strict, alias `@/` su `astro/src/`.
- Tailwind 4 tramite `@tailwindcss/vite`, prettier con `prettier-plugin-astro` e `prettier-plugin-tailwindcss`, eslint con `eslint-plugin-astro`. Niente `any`, named export nei moduli TS.
- `@vercel/analytics` e `@vercel/speed-insights` nella variante per Astro.
- Script: `dev`, `build`, `preview`, `lint`, `typecheck` (`astro check`), `test` (`node --test`), `check` (tutti).
- `.claude/launch.json`: aggiungere la configurazione `astro-dev` con porta automatica, senza toccare `next-dev`.
- `astro/AGENTS.md` breve: dove sta cosa nella versione Astro, comandi.

## Fatto quando

- `pnpm --dir astro build` produce `dist/` con una pagina segnaposto.
- `pnpm --dir astro check` verde.
