# 017 News: archivio e articolo

**Dipende da**: 008, 005. **Modello**: Sonnet. **File**: `astro/src/pages/news/`, `astro/src/components/news/`, `astro/src/components/sections/news/`.

## Lavoro

- `/news`: NewsHero, NewsFeatured/NewsFeaturedCard, archivio (oggi `NewsArchiveClient`) con filtro per Rubrica in vanilla.
- `/news/[slug]` con `getStaticPaths`: ArticleContent/ArticleReader/NewsReader.
- Rendering Markdown con le regole del 005: primo paragrafo con stile lead, immagini con didascalia in `<figure>`, link esterni con `target="_blank" rel="noopener"`, `readTime` calcolato. Plugin remark/rehype minimi e scritti nel repo se bastano poche righe.

## Fatto quando

Confronto visivo sotto soglia per l'archivio e per tutti gli articoli. Test sul calcolo di `readTime` e sulle regole lead/figure/link.
