# 009 Home: sezioni statiche

**Dipende da**: 008. **Modello**: Sonnet. **File**: `astro/src/pages/index.astro`, `astro/src/components/sections/home/` (escluse Pianta, in evidenza e news).

## Obiettivo

Home identica a Next, tranne le tre sezioni dei ticket 010 e 011 (lasciare un segnaposto della stessa altezza).

## Lavoro

- Leggere l'ordine delle sezioni da `app/(site)/page.tsx` e portarle una a una: HeroSection (CTA "Richiedi un sopralluogo" above the fold, immagine LCP con `fetchpriority="high"`), TrustStrip (con CountUpNumber), ServiceOverview, DalProgettoAllOpera, ServiceAreaSection e le altre presenti. `HomepageCta` viene dal 008.
- Portare anche `inkSweep.ts` e il suo test.

## Fatto quando

- Confronto visivo della Home sotto soglia, segnaposto esclusi.
