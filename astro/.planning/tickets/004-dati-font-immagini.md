# 004 Dati statici, font, immagini, token

**Dipende da**: 003. **Modello**: Sonnet. **File**: `astro/src/content-data/`, `astro/src/styles/globals.css`, `astro/src/assets/`, `astro/public/`, `astro/src/lib/`.

## Obiettivo

Tutto quello che le pagine leggono e che non viene da Sanity, pronto all'uso.

## Lavoro

- Copiare `content/*.ts` in `astro/src/content-data/` senza cambiare i testi; adattare solo i tipi che dipendevano da Next (`Route`, `Metadata`).
- Copiare `app/globals.css` (token `@theme`, utility, animazioni CSS) in `astro/src/styles/globals.css`.
- Font: NeueMontreal locale (300/400/700), Inter (400/500/600), IBM Plex Serif (500), self-hosted, `display: swap`, preload dei pesi above the fold, fallback metrico come `adjustFontFallback` di Next. Usare l'API font di Astro se stabile nella versione installata, altrimenti `@fontsource`.
- Immagini: copiare `public/images` in `astro/src/assets/images` (ottimizzate da `astro:assets`) e lasciare in `astro/public/` solo PDF e file serviti per URL fissa. Icone: `icon.svg` e una `apple-touch-icon.png` statica generata una volta da `app/apple-icon.tsx`.
- Portare `lib/utils/cn.ts`, `lib/scrollLock.ts`, `lib/news.ts` (`formatNewsDate`), `components/ui/button.ts`, `components/ui/badge.ts`.

## Fatto quando

- Una pagina di prova mostra i tre font e due immagini ottimizzate (`<Image>` di Astro) senza errori in build.
- Nessun testo modificato rispetto a `content/*.ts` (diff dei soli valori stringa vuoto).
