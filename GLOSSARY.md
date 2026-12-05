# Glossario

**Realizzazione**: un lavoro finito dell'impresa, mostrato nell'archivio `/realizzazioni` e, se in evidenza, in Home. Si modifica in Sanity; il codice la legge da `lib/realizzazioni`. _Da non confondere con_: "progetto" (nome di alcuni componenti storici, `ProgettoModal`, `ProgettiGrid`) e con la fase "Realizzazione" del processo di lavoro.

**Categoria**: una delle cinque famiglie di Realizzazione (residenziale, restauro, opere pubbliche, industriale, efficientamento). L'unica lista è `CATEGORIE` in `lib/realizzazioni/model.ts`.

**In evidenza**: Realizzazione con il flag `featured` in Sanity. La Home ne mostra fino a quattro; la prima è la card grande.

**Rubrica**: una delle famiglie in cui sono raggruppate le News (Progetto, Cantieri, Opere pubbliche, Certificazioni, Restauro, Azienda, Eventi). È una lista distinta dalle Categorie delle Realizzazioni. _Da non confondere con_: Categoria.
