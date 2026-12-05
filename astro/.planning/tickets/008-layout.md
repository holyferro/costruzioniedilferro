# 008 Layout: Header, Menu mobile, Footer, SEO, 404

**Dipende da**: 007. **Modello**: Sonnet. **File**: `astro/src/layouts/`, `astro/src/components/layout/`, `astro/src/lib/seo/`, `astro/src/pages/404.astro`, `astro/src/components/sections/shared/`.

## Obiettivo

Il guscio di ogni pagina, identico a Next.

## Lavoro

- `BaseLayout.astro`: `<html lang="it">`, font, `globals.css`, Analytics, SpeedInsights, ImageProtection, Header, Footer.
- `Header`, `MobileMenu`, `Footer`, `FooterLink`, `FooterReveal` in vanilla; navigazione da `content-data/navigation.ts`.
- SEO: porta `lib/seo/metadata.ts` in un componente `<Seo>` che emette gli stessi `<title>`, description, canonical, OG e Twitter di Next per ogni pagina (confrontare l'`<head>` renderizzato).
- Sezioni condivise da più pagine, in `components/sections/shared/`: `InternalHero` (hero di Servizi, Azienda, Certificazioni, Realizzazioni) e `HomepageCta` (CTA finale di quasi tutte le pagine).
- `404.astro` uguale a `not-found.tsx`. `error.tsx` non ha equivalente statico: annotarlo.

## Fatto quando

- Pagina vuota con layout: confronto visivo di header e footer sotto soglia, mobile e desktop.
- Menu mobile: apertura, chiusura, Esc, blocco dello scroll, focus trap come in Next.
- Gli `<head>` di Next e Astro coincidono (diff testuale allegato).
