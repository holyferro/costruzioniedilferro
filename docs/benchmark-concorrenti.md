# Benchmark Concorrenti — Siti Imprese Edili (Nord Italia)

Documento di monitoraggio dei siti web di imprese di costruzioni e general contractor di fascia media in **Veneto**, **Emilia-Romagna** e **Lombardia**. Serve come riferimento nel tempo per confrontare architettura informativa, pagine, tone of voice e scelte tecnologiche del sito Costruzioni Edilferro — per prendere ispirazione e individuare opportunità di miglioramento, senza copiare.

---

## 1. Metadati e criteri di selezione

- **Ultimo controllo**: 2026-12-05
- **Perimetro aziende**: imprese di costruzioni e general contractor strutturati di fascia media (indicativamente 15–150 dipendenti o realtà regionali consolidate con cantiere proprio). Esclusi colossi nazionali/quotati, micro-imprese artigiane e studi di architettura puri. _(Unica eccezione segnalata: Colombo Costruzioni, realtà storica medio-grande inclusa in Lombardia perché riferimento tecnico più avanzato del campione.)_
- **Criteri qualitativi**: siti raggiungibili e verificati dal vivo, curati graficamente, fruibili da mobile e rappresentativi di un posizionamento moderno nel settore costruzioni.
- **Metodo di valutazione "Vibe-coded o no"**: dall'esterno non è possibile stabilire con certezza assoluta se un sito sia stato scritto con AI (_vibe-coded_). Ogni sito è classificato esclusivamente su **segnali tecnici osservabili** (sorgente HTML, header HTTP, temi/CMS, librerie CSS/JS, crediti di agenzia nel footer) in quattro categorie:
  - `Agenzia / CMS classico`: CMS tradizionale (es. WordPress con tema o page builder) e/o firma esplicita di web agency/sviluppatore.
  - `Custom strutturato`: stack moderno (es. Astro, Nuxt/Headless, custom backend) con architettura curata o firma agency.
  - `Indizi vibe-coded`: pattern tipici di generazione AI (es. Tailwind + shadcn/Lucide senza firma agency, copy standardizzato, deploy minimale).
  - `Non determinabile`: segnali neutri o insufficienti.

---

## 2. Tabella comparativa rapida

| Azienda                        | Regione        | URL                                                            | Stack tecnico                                    | Stima vibe-coded         | Punti forti da osservare                                                                                |
| ------------------------------ | -------------- | -------------------------------------------------------------- | ------------------------------------------------ | ------------------------ | ------------------------------------------------------------------------------------------------------- |
| **Cazzaro Costruzioni**        | Veneto         | [cazzarocostruzioni.it](https://www.cazzarocostruzioni.it/it/) | Nuxt / Vue + Headless WordPress (Netlify)        | `Custom strutturato`     | Architettura headless veloce, navigazione numerata (`01–04`), spazio fisico "Atelier"                   |
| **Impresa Edilco**             | Veneto         | [impresaedilco.it](https://www.impresaedilco.it/)              | WordPress custom (ACF) + Bootstrap + GSAP/Lenis  | `Agenzia / CMS classico` | Copy istituzionale caldo ("atto di fiducia"), fotografia autoriale di cantiere                          |
| **IA2 Buildings**              | Veneto         | [ia2buildings.com](https://ia2buildings.com/)                  | WordPress + WPBakery + GSAP/Lenis                | `Agenzia / CMS classico` | Company profile scaricabile, SOA in evidenza, navigazione per `Opere` e `Ambiti`                        |
| **Edilgrisotto Group**         | Veneto         | [edilgrisottogroup.it](https://edilgrisottogroup.it/)          | WordPress + Breakdance + GSAP/Lenis              | `Agenzia / CMS classico` | Lead magnet differenziante ("Servizio 2^ Opinione"), FAQ, testimonianze e WhatsApp                      |
| **Impresa CEV**                | Veneto         | [impresacev.com](https://www.impresacev.com/)                  | WordPress + Elementor + Swiper                   | `Agenzia / CMS classico` | Essenzialità estrema (5 voci di menu), PDF istituzionali, credenziali clienti/collaborazioni            |
| **Garc Costruzioni S.p.A. SB** | Emilia-Romagna | [garccostruzioni.it](https://garccostruzioni.it/)              | WordPress + Elementor + Swiper                   | `Agenzia / CMS classico` | Posizionamento B Corp/ESG, sezione BIM, metodo proprietario (`VISIOON+` / TCO)                          |
| **AEC Costruzioni**            | Emilia-Romagna | [aeccostruzioni.com](https://aeccostruzioni.com/)              | WordPress FSE tema custom + WPML                 | `Agenzia / CMS classico` | Tema a blocchi moderno (FSE), pagina `Sostenibilità` e `Clienti`, video istituzionale                   |
| **Dal Rio Costruzioni**        | Emilia-Romagna | [dalrio.it](https://www.dalrio.it/)                            | WordPress + Elementor + Swiper                   | `Agenzia / CMS classico` | Menu orientato al target (`Condomini`, `Aziende`, `Privati`, `Pubblico`) + case history                 |
| **MGM Costruzioni**            | Emilia-Romagna | [mgmcostruzioni.it](https://mgmcostruzioni.it/)                | WordPress + Elementor + Swiper                   | `Agenzia / CMS classico` | Processo spiegato a fasi ("Il metodo MGM"), CTA diretta e chiara per privati                            |
| **Zannini Costruzioni**        | Emilia-Romagna | [zanninicostruzioni.it](https://www.zanninicostruzioni.it/)    | WordPress + Divi + Swiper                        | `Agenzia / CMS classico` | Pagine dedicate a `Parco macchine` e `Certificazioni`, separazione `Interventi` / `Servizi`             |
| **Colombo Costruzioni S.p.A.** | Lombardia      | [colombo-costruzioni.it](https://colombo-costruzioni.it/)      | Astro v5 + Tailwind CSS + GSAP/Lenis (Netlify)   | `Custom strutturato`     | Miglior stack tecnico del lotto; architettura editoriale, `Salute e sicurezza`, `Premi`                 |
| **Taramelli S.r.l.**           | Lombardia      | [taramelli.org](https://www.taramelli.org/)                    | WordPress + Elementor + GSAP/Lenis               | `Agenzia / CMS classico` | Estetica editoriale/sartoriale, multilingua (IT/EN/FR), sezione "Ci hanno scelto"                       |
| **IMR S.r.l.**                 | Lombardia      | [imrsrl.com](https://imrsrl.com/)                              | WordPress + Elementor + Swiper                   | `Agenzia / CMS classico` | Distinzione tra `Archivio Cantieri` e `Casi di successo`, copy asciutto e concreto                      |
| **P.G.M. S.r.l.**              | Lombardia      | [pgmsrl.com](https://www.pgmsrl.com/)                          | WordPress (tema Kinsey) + Elementor + GSAP/Lenis | `Agenzia / CMS classico` | Sezione `Cantieri live` e brochure IT/EN scaricabili subito dal menu                                    |
| **Impresa Frigerio**           | Lombardia      | [impresafrigerio.com](https://www.impresafrigerio.com/)        | Custom (Microsoft IIS) + Bootstrap + Swiper      | `Custom strutturato`     | Trust signals granulari nel menu (`SOA`, `ISO`, `Cassa Edile Awards`, `Codice Etico`, `Global Service`) |

---

## 3. Schede di dettaglio per regione

### Veneto

#### 1. Cazzaro Costruzioni

- **URL**: https://www.cazzarocostruzioni.it/it/
- **Sede / Profilo**: Trebaseleghe (PD), attiva tra Padova, Treviso e Venezia da oltre 60 anni; residenziale classe A4, strutture sociosanitarie, riqualificazioni.
- **Struttura del sito**: Menu minimale e numerato (`01 Proposte immobiliari`, `02 Progetti`, `03 Chi siamo`, `04 Atelier`), oltre a focus tematici in home (`Cazzaro Energy HUB`, progetti bandiera).
- **Tone of voice & CTA**: Istituzionale contemporaneo, orientato alla qualità abitativa e alla sostenibilità. CTA morbide ed esplorative: _"Scopri chi siamo"_, _"Tutte le proposte"_, _"Eventi in Atelier"_.
- **Stack tecnico**: Frontend **Nuxt / Vue** con **Headless WordPress** e **Swiper**, ospitato su **Netlify**.
- **Stima vibe-coded**: `Custom strutturato` — architettura Jamstack/headless con crediti espliciti dell'agenzia _Palazzina Creativa_ nel footer.
- **Spunti di ispirazione**: Navigazione ultra-pulita a 4 voci e resa molto fluida grazie al frontend disaccoppiato; ottimo equilibrio tra identità storica ("oltre 60 anni") e estetica attuale.

#### 2. Impresa Edilco

- **URL**: https://www.impresaedilco.it/
- **Sede / Profilo**: Conegliano (TV), operativa dal 1973 in edilizia civile, industriale, ristrutturazioni e restauri storici (TV/BL/Veneto).
- **Struttura del sito**: `Azienda` (`Edilco`, `Certificazioni`), `Servizi` (`Nuove costruzioni`, `Ristrutturazioni`, `Restauri edifici storici`, `Manutenzioni edili`), `Progetti e realizzazioni`, `Soluzioni immobiliari`, `Contatti`.
- **Tone of voice & CTA**: Autorevole, misurato e umano (_"Costruire è un atto di fiducia. Ogni cantiere è una promessa mantenuta"_). CTA sobrie: _"Scopri di più"_, _"I progetti"_, _"Invia la richiesta"_.
- **Stack tecnico**: **WordPress** con tema custom (`farmerbit`), **ACF**, **Bootstrap**, **GSAP/Lenis** e **Swiper** su Nginx/PHP 8.4.
- **Stima vibe-coded**: `Agenzia / CMS classico` — tema su misura firmato _farmerbit_ con crediti fotografici dedicati (Giuseppe Dall'Arche & Alberto Piccoli).
- **Spunti di ispirazione**: Molto vicino per dimensione, territorio e tono a Costruzioni Edilferro. L'investimento in fotografia reale d'autore eleva enormemente la percezione di solidità senza effetti speciali superflui.

#### 3. IA2 Buildings

- **URL**: https://ia2buildings.com/
- **Sede / Profilo**: Padova (PD), impresa di costruzioni generali e general contractor certificata SOA (OG1 VI classifica) e ISO.
- **Struttura del sito**: `Home`, `Servizi`, `Opere`, `Ambiti`, `Chi siamo`, `Certificazioni`, `News`, `Lavora con noi`; nel footer: `Codice etico e modello 231`, `Whistleblowing`, `Download company profile`.
- **Tone of voice & CTA**: Diretto, ingegneristico e pragmatico (_"Gestiamo progetti complessi. In poche parole: siamo un General Contractor."_). CTA: _"Contattaci"_, _"Download company profile"_.
- **Stack tecnico**: **WordPress** (tema _Catana_ + **WPBakery**) arricchito con **GSAP/Lenis** su Apache.
- **Stima vibe-coded**: `Agenzia / CMS classico` — WordPress + WPBakery con firma _REBULA_ nel footer.
- **Spunti di ispirazione**: La presenza del **company profile scaricabile in PDF** e l'esposizione chiara della categoria/classifica SOA già in homepage parlano benissimo a professionisti ed enti pubblici.

#### 4. Edilgrisotto Group

- **URL**: https://edilgrisottogroup.it/
- **Sede / Profilo**: Veneto centrale (VI, PD, TV, RO), impresa storica dal 1927 focalizzata su ristrutturazioni chiavi in mano, rifacimento/isolamento tetti e linea industriale.
- **Struttura del sito**: `Chi Siamo`, servizi verticali (`Rifacimento tetti`, `Isolamento tetti`, `Linea industriale`), `Realizzazioni`, `Video`, `Servizio 2^ Opinione`, `Testimonianze`, `F.A.Q.`, `Blog`, `Contatti`.
- **Tone of voice & CTA**: Narrativo e molto orientato al privato (_"Ogni casa inizia da un gesto semplice... Dal 1927"_, garanzie su tempi e costi "senza sorprese"). CTA ad alta conversione: _"Chiamaci"_, _"WhatsApp"_, _"2^ Opinione"_.
- **Stack tecnico**: **WordPress** con **Breakdance** builder, **GSAP/Lenis** e **Swiper**.
- **Stima vibe-coded**: `Agenzia / CMS classico` — stack WordPress/Breakdance gestito da agenzia con struttura funnel marketing.
- **Spunti di ispirazione**: Anche se il tono è più commerciale del nostro, sono molto intelligenti le sezioni **F.A.Q.**, **Testimonianze** e un'offerta d'ingresso a basso attrito (per noi il equivalente è _"Richiedi un sopralluogo"_).

#### 5. Impresa CEV

- **URL**: https://www.impresacev.com/
- **Sede / Profilo**: Treviso (TV), storica impresa di costruzioni e restauro attiva nel Nord Italia su residenziale, direzionale, commerciale e recupero.
- **Struttura del sito**: Menu essenzialissimo a 5 voci (`Chi siamo`, `Progetti`, `News`, `Real Estate`, `Contatti`); in home blocchi dedicati a clienti, collaborazioni e PDF istituzionali.
- **Tone of voice & CTA**: Istituzionale, sobrio e architettonico (_"Vocati all'architettura costruttiva da più di mezzo secolo"_). CTA: _"Scopri chi siamo"_, _"Tutti i nostri progetti"_, _"Scarica PDF"_.
- **Stack tecnico**: **WordPress** + **Elementor** (`hello-elementor` child) + **Swiper** + **Yoast**.
- **Stima vibe-coded**: `Agenzia / CMS classico` — WordPress/Elementor con firma _UDB Studio_ nel footer.
- **Spunti di ispirazione**: Ottimo esempio di sottrazione: pochissime voci di menu, gerarchia pulita e valorizzazione delle **collaborazioni con studi e committenti**.

---

### Emilia-Romagna

#### 6. Garc Costruzioni S.p.A. SB

- **URL**: https://garccostruzioni.it/
- **Sede / Profilo**: Carpi (MO), EPC Contractor e impresa generale di costruzioni certificata **B Corp** (Società Benefit), attiva in costruzioni, restauro, industriale e O&M.
- **Struttura del sito**: `Costruzioni`, `VISIOON+`, `Valore del costruito e ESG`, `BIM`, `Certificazioni`, `Download`, `News`, `Lavora con noi`.
- **Tone of voice & CTA**: Corporate evoluto e orientato al valore nel ciclo di vita (_Total Cost of Ownership_), unito a frasi identitarie concrete (_"Il motore è la passione"_). CTA: _"Case History"_, _"Scopri di più"_.
- **Stack tecnico**: **WordPress** + **Elementor** (`hello-elementor`) + **Swiper** + **Yoast** su Nginx.
- **Stima vibe-coded**: `Agenzia / CMS classico` — classico impianto WordPress/Elementor gestito da team/agenzia corporate.
- **Spunti di ispirazione**: Sezione **Download** centralizzata (certificazioni, bilanci, schede) e narrazione dedicata a **BIM** ed **ESG** per parlare a committenti strutturati.

#### 7. AEC Costruzioni

- **URL**: https://aeccostruzioni.com/
- **Sede / Profilo**: Modena (MO), general contractor per grandi costruzioni, ristrutturazioni su misura e sviluppo immobiliare, con forte accento su sicurezza e sostenibilità.
- **Struttura del sito**: `Home`, `Chi siamo`, `Servizi`, `Sostenibilità`, `Realizzazioni`, `Vendita immobili`, `Clienti`, `Lavora con noi`, `Blog`, `Contatti`.
- **Tone of voice & CTA**: Istituzionale solido e rassicurante (_"Soluzioni che costruiscono il futuro"_, focus sui tre pilastri ESG). CTA: _"Guarda il video"_, _"Scopri i nostri progetti"_, _"I nostri servizi"_.
- **Stack tecnico**: **WordPress Full Site Editing (FSE)** con tema custom (`tema99-fse-modern`), **WPML** multilingua e **Yoast** su Nginx.
- **Stima vibe-coded**: `Agenzia / CMS classico` — tema WordPress FSE proprietario con firma esplicita _TEAM99 Web Agency Modena_.
- **Spunti di ispirazione**: Pagina dedicata ai **Clienti** come leva di fiducia immediata e uso pulito del video istituzionale in homepage senza appesantire la navigazione.

#### 8. Dal Rio Costruzioni S.r.l.

- **URL**: https://www.dalrio.it/
- **Sede / Profilo**: Castenaso (BO), impresa edile certificata SOA attiva su condomini, aziende, privati, enti pubblici e lavorazioni specialistiche (impermeabilizzazioni/isolamento).
- **Struttura del sito**: `Home`, `Chi siamo`, `Servizi` suddivisi **per target** (`Condomini`, `Aziende`, `Privati`, `Pubblico`) + verticali tecnici (`Impermeabilizzazione e isolamento`), `Lavori / Case history`, `Contatti`.
- **Tone of voice & CTA**: Chiaro, concreto e orientato al problema del cliente (_"Siete alle prese con ristrutturazioni del condominio? Noi vi offriamo un aiuto concreto"_). CTA: _"Contattaci"_.
- **Stack tecnico**: **WordPress** + **Elementor** + **Swiper** + **Yoast**.
- **Stima vibe-coded**: `Agenzia / CMS classico` — WordPress/Elementor standard da agenzia locale.
- **Spunti di ispirazione**: L'organizzazione dei servizi **per tipologia di committente** (`Privati`, `Aziende`, `Condomini`, `Pubblico`) rispecchia direttamente il nostro target multiplo e riduce l'attrito nella navigazione.

#### 9. MGM Costruzioni

- **URL**: https://mgmcostruzioni.it/
- **Sede / Profilo**: Bologna (BO), impresa di costruzioni e ristrutturazioni chiavi in mano per residenziale e commerciale, con divisione impianti e consulenza.
- **Struttura del sito**: `Home`, `Chi Siamo`, `Servizi` (`Ristrutturazioni`, `Nuove Costruzioni`, `Consulenza`, `Ascensori`), `Realizzazioni`, `Blog`, `Contatti`; blocco centrale in home _"Come lo facciamo — Il metodo MGM"_ articolato in fasi.
- **Tone of voice & CTA**: Diretto, accessibile e rassicurante per committenti privati e studi tecnici. CTA esplicite: _"Contattaci Subito"_, _"Scopri di più"_.
- **Stack tecnico**: **WordPress** + **Elementor** (`hello-elementor` child) + **Swiper** + **Yoast** su Nginx.
- **Stima vibe-coded**: `Agenzia / CMS classico` — impianto WordPress/Elementor con child theme da agenzia.
- **Spunti di ispirazione**: Rendere visibile il **processo di lavoro per fasi** già in homepage aiuta il cliente privato a capire cosa succede dal sopralluogo alla consegna.

#### 10. Zannini Costruzioni S.r.l.

- **URL**: https://www.zanninicostruzioni.it/
- **Sede / Profilo**: Castelnovo ne' Monti (RE), impresa generale di costruzioni e general contractor per interventi pubblici, industriali, aziendali e infrastrutturali.
- **Struttura del sito**: `Home`, `Chi siamo` (`General contractor`, `Progettazione`, `Certificazioni`, `Parco macchine`), `Interventi` (`Pubblici`, `Industriali`, `Aziendali`), `Servizi`, `Contatti`.
- **Tone of voice & CTA**: Concreto, operativo e territoriale, focalizzato su mezzi propri e affidabilità esecutiva. CTA: _"Contattaci"_, _"Vai ai contatti"_.
- **Stack tecnico**: **WordPress** + **Divi** (`Divi-child`) + **Swiper** + **Yoast** su LiteSpeed.
- **Stima vibe-coded**: `Agenzia / CMS classico` — WordPress con child theme Divi configurato in modo tradizionale.
- **Spunti di ispirazione**: La pagina dedicata al **Parco macchine** è un trust signal molto efficace per un'impresa con mezzi di proprietà (esattamente uno dei punti di forza di Edilferro): dimostra capacità operativa reale.

---

### Lombardia

#### 11. Colombo Costruzioni S.p.A.

- **URL**: https://colombo-costruzioni.it/
- **Sede / Profilo**: Lecco / Milano, dal 1905 (cinque generazioni). General contractor storico di fascia medio-grande (opere iconiche, restauro, edilizia sostenibile, facility management).
- **Struttura del sito**: `Chi siamo` (`Innovazione`, `Certificazioni`, `Premi e riconoscimenti`), `Competenze` (`General Contractor`, `Facility Management`), `Progetti`, `Strategia e impegno` (`Persone`, `Salute e sicurezza`, `Ambiente`), versione `EN`.
- **Tone of voice & CTA**: Istituzionale, sobrio e di altissimo profilo (_"Dal 1905 costruiamo il futuro"_, _"Cinque generazioni di costruttori"_). Pochissime CTA urlate, grande spazio ai progetti e ai valori.
- **Stack tecnico**: **Astro v5** + **Tailwind CSS** + **GSAP/Lenis** + **Swiper**, ospitato su **Netlify**.
- **Stima vibe-coded**: `Custom strutturato` — architettura Astro v5 + Tailwind + GSAP ingegnerizzata su misura (multi-lingua, sezione credits, design system editoriale avanzato; nessun pattern AI-template).
- **Spunti di ispirazione**: È il riferimento tecnico ed estetico più vicino allo spirito del nostro stack moderno. Ottime le sezioni **Salute e sicurezza** e **Persone**, che trasformano la solidità aziendale in contenuto credibile.

#### 12. Taramelli S.r.l.

- **URL**: https://www.taramelli.org/
- **Sede / Profilo**: Bergamo (BG), general contractor di fascia alta specializzato in ristrutturazioni complesse, edilizia di pregio e contract.
- **Struttura del sito**: `Chi siamo`, `Servizi`, `Realizzazioni`, `Lavora con noi`, `News`, `Contatti`, multilingua `IT / EN / FR`; in home sezione loghi/referenze _"Ci hanno scelto"_.
- **Tone of voice & CTA**: Editoriale, elegante e orgogliosamente radicato nel saper fare (_"a regola d'arte"_, _"Bellezza in costruzione"_, _"costruttori bergamaschi"_). CTA: _"Scopri le Realizzazioni"_, _"Collaboriamo"_, _"Contattaci"_.
- **Stack tecnico**: **WordPress** + **Elementor** (`hello-elementor` child) + **GSAP/Lenis** + **Swiper** su Nginx.
- **Stima vibe-coded**: `Agenzia / CMS classico` — WordPress/Elementor personalizzato con animazioni GSAP/Lenis.
- **Spunti di ispirazione**: Dimostra che un'impresa edile può usare un linguaggio curato ed elegante senza sembrare uno studio di architettura, rivendicando con fierezza l'identità di costruttore.

#### 13. IMR S.r.l.

- **URL**: https://imrsrl.com/
- **Sede / Profilo**: Bergamo / Brescia, impresa di costruzioni residenziali, commerciali, industriali e sviluppo immobiliare chiavi in mano.
- **Struttura del sito**: `Home`, `Chi siamo`, `Certificazioni`, `Lavora con noi`, `Real Estate` (`Archivio Cantieri`), `Casi di successo`, `Edilizia` (`General Contractor`, `Commerciale`, `Industriale`, `Ristrutturazioni`), `Contatti`.
- **Tone of voice & CTA**: Asciutto, moderno e orientato alla concretezza (_"Progetti edili chiavi in mano"_, _"Un unico interlocutore"_, _"Costruiamolo insieme"_). CTA: _"Scopri le residenze"_, _"Contattaci"_.
- **Stack tecnico**: **WordPress** + **Elementor** (`hello-elementor-child`) + **Swiper** su Nginx.
- **Stima vibe-coded**: `Agenzia / CMS classico` — WordPress/Elementor con firma individuale dello sviluppatore (_De Poli Silvano_) nel footer.
- **Spunti di ispirazione**: Molto utile la separazione tra **Casi di successo** (pochi lavori raccontati bene) e **Archivio Cantieri** (prova di continuità operativa).

#### 14. P.G.M. S.r.l.

- **URL**: https://www.pgmsrl.com/
- **Sede / Profilo**: San Paolo d'Argon (BG), general contractor con oltre 20 anni di esperienza in edilizia d'impresa, commerciale, ricettiva e industriale.
- **Struttura del sito**: `Azienda`, `Progetti`, `Cantieri live`, `Servizi`, `PGM per lo Sport`, `Brochure (IT / EN)`, `Contatti`.
- **Tone of voice & CTA**: Professionale, snello e B2B (_"Gestione dei progetti chiavi in mano"_). CTA: _"Tutti i progetti"_, download diretto brochure IT/EN.
- **Stack tecnico**: **WordPress** (tema _Kinsey_ + **Elementor**) + **Bootstrap** + **GSAP/Lenis** + **Swiper** su Nginx.
- **Stima vibe-coded**: `Agenzia / CMS classico` — tema WordPress personalizzato con firma _Bitquid.com_ nel footer.
- **Spunti di ispirazione**: La voce **`Cantieri live`** è un'idea ad alto impatto di trasparenza e fiducia: mostra che l'impresa è attiva oggi sul territorio, non solo nei lavori passati.

#### 15. Impresa Frigerio S.r.l.

- **URL**: https://www.impresafrigerio.com/
- **Sede / Profilo**: Longone al Segrino (CO), operativa tra Como e Lecco in costruzioni civili/industriali, ristrutturazioni, global service e sicurezza in cantiere (linee vita).
- **Struttura del sito**: Menu molto strutturato su governance e credenziali (`SOA`, `ISO`, `Sostenibilità`, `Cassa Edile Awards`, `Codice Etico`, `Partners`, `Approfondimenti`) affiancato alle aree operative (`Building`, `Servizio post-vendita`, `Manutenzione global service`).
- **Tone of voice & CTA**: Tecnico, rigoroso e focalizzato su sicurezza, formazione e durata nel tempo. CTA: _"Approfondisci"_, _"Contatti"_.
- **Stack tecnico**: Sito **custom** su **Microsoft IIS** con **Bootstrap** e **Swiper**.
- **Stima vibe-coded**: `Custom strutturato` — piattaforma web agency custom con firma _Figure Creative_ nel footer.
- **Spunti di ispirazione**: Eccellente uso di **segnali di affidabilità verificabili** (SOA, ISO, Cassa Edile Awards, servizio post-vendita) come elementi di primo livello e non nascosti in un trafiletto.

---

## 4. Sintesi finale per Costruzioni Edilferro

### Fotografia tecnologica (e questione "vibe-coded")

- **Nessuno** dei 15 concorrenti selezionati presenta indizi di siti _vibe-coded_: il mercato delle imprese edili strutturate nel Nord Italia è ancora dominato da **WordPress** gestito da web agency locali (12 su 15), spesso abbellito con **GSAP/Lenis** e **Swiper**.
- Solo **2 su 15** adottano architetture moderne Jamstack/JS-first (Colombo Costruzioni con **Astro v5 + Tailwind** su Netlify; Cazzaro Costruzioni con **Nuxt + Headless WordPress** su Netlify).
- Con **Next.js App Router + Sanity CMS + CSS leggero (senza librerie di animazione pesanti)**, Costruzioni Edilferro parte già **tecnologicamente davanti alla quasi totalità dei concorrenti regionali** su velocità mobile, manutenibilità e pulizia del codice.

### Pattern strutturali e di contenuto da monitorare nel tempo

1. **Navigazione snella (5–6 voci)**: i siti più autorevoli (Cazzaro, CEV, Edilco, Colombo) tengono il menu essenziale e lasciano respirare le pagine.
2. **Realizzazioni raccontate, non solo gallerie**: i migliori distinguono tra pochi **casi in evidenza / casi di successo** e l'**archivio completo** filtrabile per categoria (esattamente la direzione del nostro `In evidenza` + `/realizzazioni`).
3. **Trust signals "tangibili"**: oltre a **SOA e ISO**, i concorrenti più convincenti mettono in pagina **mezzi di proprietà / parco macchine** (Zannini), **sicurezza e persone** (Colombo, Frigerio), **premi/riconoscimenti di settore** (Cassa Edile Awards) e **company profile scaricabile in PDF** (IA2, CEV, PGM).
4. **Cantieri attivi / News reali**: avere aggiornamenti vivi (es. `Cantieri live` di PGM o news di cantiere reali su Sanity) separa un'impresa operosa da un sito vetrina fermo da anni.
5. **Percorsi per target e processo chiaro**: esplicitare i target (`Privati`, `Enti Pubblici`, `Professionisti`, come fa Dal Rio) e le fasi di lavoro (come MGM) rende più naturale arrivare alla nostra CTA primaria **"Richiedi un sopralluogo"**.
6. **Tone of voice**: vince la sobrietà concreta (Edilco, CEV, Colombo): frasi brevi, fotografia reale di cantieri e maestranze, zero slogan da startup.
