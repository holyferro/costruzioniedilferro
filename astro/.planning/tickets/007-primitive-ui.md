# 007 Primitive UI vanilla

**Dipende da**: 004. **Modello**: Sonnet. **File**: `astro/src/components/ui/`.

## Obiettivo

Riscrivere in `.astro` + `<script>` vanilla le primitive client di `components/ui/`, stesso comportamento.

## Lavoro

- `Reveal`, `CountUpNumber`, `RotatingWord`, `ScrollIndicator`, `ScrollToHash`, `Overlay` (con `scrollLock`), `ImageProtection`, `CloseButton`, `Eyebrow`, `DecorativeRings`.
- Un solo script per tipo di componente, eseguito una volta per pagina; IntersectionObserver dove Next usava effetti di scroll.
- Rispettare `prefers-reduced-motion` come oggi (`usePrefersReducedMotion`).
- Pagina di prova interna `/_ui` (esclusa dalla build di produzione) che mostra ogni primitiva.

## Fatto quando

- Ogni primitiva si comporta come in Next (verificato a mano nel browser integrato e annotato nel report).
- Zero React nel bundle.
