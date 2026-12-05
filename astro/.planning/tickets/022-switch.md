# 022 Switch

**Bloccato**: si apre solo su richiesta esplicita dell'utente. **Esegue**: utente, con l'orchestratore come guida.

## Passi

1. Ultimo export da Sanity, merge, Sanity congelato (nessuna modifica dopo).
2. Progetto Vercel di produzione: root directory `astro/`.
3. Macserver: `scripts/macserver-deploy.sh` e container puntati ad `astro/`.
4. Dominio `costruzioniedilferro.com` solo se e quando l'utente lo chiede (vedi memoria "Dominio: ultimo passo").
5. Ritorno indietro: rimettere la root directory alla radice.

Il codice Next resta nel repo come backup; la sua rimozione è una decisione separata.
