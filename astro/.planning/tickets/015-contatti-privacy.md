# 015 Contatti e Privacy

**Dipende da**: 008. **Modello**: Sonnet. **File**: `astro/src/pages/contatti.astro`, `astro/src/pages/privacy-policy.astro`, `astro/src/components/sections/contatti/`.

## Lavoro

- Pagina Contatti identica, compresa la mappa statica attuale (scelta voluta, vedi memoria "Mappa Google resta").
- Form: stessa validazione e stessi messaggi di `app/(site)/contatti/actions.ts`, eseguiti nel client; in caso di successo mostra lo stesso stato di successo. Nessun invio: commento `shortcut:` che rimanda all'integrazione email futura.
- Privacy policy con i testi di `content-data/legal.ts`.

## Fatto quando

Confronto visivo sotto soglia per entrambe; i tre errori di validazione e il successo provati nel browser e annotati.
