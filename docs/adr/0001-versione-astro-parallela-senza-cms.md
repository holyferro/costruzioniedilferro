# Versione Astro parallela, contenuti nel repo, nessun CMS

Il sito Next + Sanity resta intatto e fa da backup. Accanto nasce una copia 1:1 in Astro nella cartella `astro/`, statica e con JavaScript solo dove serve, per allinearsi alle prestazioni dei concorrenti (il riferimento è Lighthouse mobile). News e Realizzazioni diventano file Markdown nel repo, esportati da Sanity una volta e da lì in avanti modificati da un agente AI tramite PR, senza un'interfaccia di gestione: il sito non avrà redattori umani.

## Considered Options

- Restare su Next ottimizzando: guadagno minore, perché React resta sulla pagina finché ci sono componenti client globali come l'Header.
- Astro con isole React riusate: migrazione più rapida, ma React viene caricato su ogni pagina e si perde il motivo del passaggio.
- Repo separato: zero ritocchi al repo attuale, ma confronto visivo e PR più scomodi.

## Consequences

- Allo switch cambia solo la root directory su Vercel e sul macserver; tornare indietro è la stessa impostazione al contrario.
- La bozza è la PR con anteprima Vercel: non esiste uno stato "non pubblicato" nei contenuti.
- Le foto in ingresso perdono sempre i metadati EXIF (GPS dei cantieri) e vengono ridimensionate prima del commit.
