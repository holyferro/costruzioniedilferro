# 011 Home: Realizzazioni in evidenza e News

**Dipende da**: 008, 005. **Modello**: Sonnet. **File**: `astro/src/components/sections/home/FeaturedProjects.astro` (rinominare in `RealizzazioniInEvidenza.astro`), `NewsUpdatesSection.astro`.

## Obiettivo

Le due sezioni della Home che leggono i contenuti.

## Lavoro

- In evidenza: fino a quattro Realizzazioni con `inEvidenza`, ordinate per `ordine`; la prima è la card grande.
- News: stessa selezione e stessa interazione di `NewsUpdatesSection.tsx`.

## Fatto quando

- Con gli stessi contenuti (export del 005 fatto sullo stesso stato di Sanity), confronto visivo della Home intera sotto soglia.
