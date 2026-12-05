# 020 Skill dell'agente contenuti

**Dipende da**: 016, 017, 019. **Modello**: Opus (scrittura della skill), Sonnet per la prova. **File**: `.claude/skills/contenuti-edilferro/`.

## Obiettivo

Una skill di progetto che permette a un agente di gestire News e Realizzazioni senza errori, al posto del CMS.

## Lavoro

- Seguire `writing-for-agents`. Operazioni: aggiungere, modificare, togliere News e Realizzazioni; mettere/togliere In evidenza e cambiare l'ordine; sostituire foto.
- Ogni operazione: foto sempre via `prepara-foto.mjs`; alt text descrittivo obbligatorio; frontmatter conforme allo schema; `pnpm --dir astro build`; screenshot della pagina toccata e della Home se cambia In evidenza; branch, commit, PR verso `main` con anteprima Vercel come bozza.
- Termini dal `GLOSSARY.md` (Realizzazione, Categoria, In evidenza, Rubrica); tono dai testi esistenti e da `.planning/PROJECT.md`.
- Cosa l'agente deve chiedere invece di inventare: date, luoghi, nomi di committenti, dati tecnici.

## Fatto quando

Prova con un subagent Sonnet senza contesto: aggiunge una News di prova e una Realizzazione di prova con foto, apre la PR, l'orchestratore controlla l'anteprima; poi la PR viene chiusa senza merge.
