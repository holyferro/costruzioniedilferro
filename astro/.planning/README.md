# Versione Astro: piano a ticket

Copia 1:1 del sito Next in `astro/`, statica, senza Sanity. Decisione e motivi: `docs/adr/0001-versione-astro-parallela-senza-cms.md`. Termini: `GLOSSARY.md` (Realizzazione, Categoria, In evidenza, Rubrica).

## Regole che valgono per ogni ticket

- Il sito Next non si tocca: niente modifiche fuori da `astro/`, salvo il ticket 002 (config della radice) e i documenti.
- "1:1" vuol dire: stesse URL, stessi metadata e OG, stesso aspetto su mobile (375×812) e desktop (1440×900), misurato con il confronto screenshot del ticket 006.
- Componenti `.astro` più `<script>` vanilla. React/Preact solo con un motivo scritto nel ticket e approvato dall'orchestratore.
- Nessuna dipendenza nuova senza motivo scritto nel ticket.
- I testi vengono da `content/*.ts` copiati in `astro/src/content-data/`, mai riscritti a mano.
- Le Realizzazioni nel codice si chiamano Realizzazioni: niente `Progetto*`.

## Orchestrazione

- Orchestratore: la sessione principale (Opus). Legge i ticket, assegna, rivede, apre le PR, fa il merge.
- Esecutori: subagent Sonnet, un ticket ciascuno, ognuno nel proprio worktree e branch `astro/NNN-nome`.
- In parallelo solo ticket con dipendenze chiuse e senza file in comune (colonna "File" dei ticket).
- Il subagent consegna: diff, output di `pnpm --dir astro check`, screenshot di confronto delle pagine toccate, elenco di cosa non ha verificato.
- L'orchestratore rivede il diff contro i criteri "Fatto quando", poi PR verso `main`.
- Merge: l'orchestratore per i ticket solo `astro/` con check verdi e confronto visivo sotto soglia; l'utente per il 002 e il 021.
- Un ticket è chiuso quando il suo stato qui sotto è `fatto` e la PR è su `main`.

## Ordine e stato

| #   | Ticket                                        | Dipende da    | Stato    |
| --- | --------------------------------------------- | ------------- | -------- |
| 001 | Misura di partenza Lighthouse                 | –             | da fare  |
| 002 | Ritocchi config radice (merge utente)         | –             | fatto (in attesa di merge utente) |
| 003 | Scheletro Astro                               | 002           | da fare  |
| 004 | Dati statici, font, immagini, token           | 003           | da fare  |
| 005 | Export Sanity e Content Collections           | 003           | da fare  |
| 006 | Confronto visivo Next vs Astro                | 003           | da fare  |
| 007 | Primitive UI vanilla                          | 004           | da fare  |
| 008 | Layout: Header, Menu mobile, Footer, SEO, 404 | 007           | da fare  |
| 009 | Home: sezioni statiche                        | 008           | da fare  |
| 010 | Home: Pianta interattiva                      | 008           | da fare  |
| 011 | Home: Realizzazioni in evidenza e News        | 008, 005      | da fare  |
| 012 | Servizi                                       | 008           | da fare  |
| 013 | Azienda                                       | 008           | da fare  |
| 014 | Certificazioni                                | 008           | da fare  |
| 015 | Contatti e Privacy                            | 008           | da fare  |
| 016 | Archivio Realizzazioni                        | 008, 005      | da fare  |
| 017 | News: archivio e articolo                     | 008, 005      | da fare  |
| 018 | Check e test della versione Astro             | 009–017       | da fare  |
| 019 | Script di ingresso foto                       | 003           | da fare  |
| 020 | Skill dell'agente contenuti                   | 016, 017, 019 | da fare  |
| 021 | Deploy parallelo e verifica finale            | 018, 020      | da fare  |
| 022 | Switch (solo su richiesta esplicita)          | 021           | bloccato |

Ondate possibili: [001, 002] → [003] → [004, 005, 006, 019] → [007] → [008] → [009–017, a gruppi senza file comuni] → [018, 020] → [021].
