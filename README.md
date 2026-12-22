# Sito di Filippo — prototipo e design system

Materiale di progettazione per il sito di un giovane fisioterapista: insight dell’intervista, esplorazioni visive, prototipo navigabile e design system in bozza.

## Redesign del 20 dicembre 2026

**[Homepage attuale (Redesign)](index.html)** · **[Esplorazione stili illustrativi](esplorazione-illustrazioni/index.html)** · [Prompt illustrazioni](esplorazione-illustrazioni/PROMPT-NANO-BANANA.md)

La versione principale del sito si trova nella radice del repository (`index.html`, `css/`, `js/`, `assets/`), pronta per la pubblicazione statica (es. GitHub Pages). Le versioni e gli studi precedenti restano conservati come archivio in `esplorazioni/` e `docs/`.

## Revisione del 13 dicembre 2026

**[Step 05 · Homepage da mostrare a Filippo](esplorazioni/home/index.html)** · [Desktop](docs/home-05.png) · [Telefono](docs/home-05-mobile.png)

Il file HTML funziona anche separatamente dalla cartella. Foto dei servizi e testi sono provvisori. Il collegamento WhatsApp apre il numero reale, senza invii automatici. Per rigenerare la pagina dalla tavola 04 e dai componenti di Gesti eseguire `node esplorazioni/home/build.cjs` dalla radice del progetto. Le sorgenti della nuova composizione sono in [esplorazioni/home](esplorazioni/home).

[Analisi UX e piano di implementazione](docs/piano-ux-identita.md) · [Il ginocchio e il caffè, prova navigabile](esplorazioni/gesti/index.html) · [Anteprima desktop](docs/gesti-desktop.png) · [Anteprima mobile](docs/gesti-mobile.png)

La prima direzione **Gesti** resta disponibile nella [home precedente](esplorazioni/gesti/index.html) e nella [guida visiva con risorse SVG](esplorazioni/gesti/sistema.html). Restano da validare i testi e le informazioni sullo studio.

- Il comando EN / IT cambia lingua mantenendo il testo e le selezioni in memoria. Per iniziare in inglese aggiungere `?lang=en` alla pagina. Per confrontare il titolo alternativo usare `?font=sinistre`.
- [Apertura](docs/gesti-apertura.png) · [English](docs/gesti-english.png) · [Illustrazioni](docs/gesti-illustrazioni.png) · [Contatto](docs/gesti-contatto.png) · [Dettaglio del ginocchio](docs/gesti-ginocchio.png)
- Il contatto consente di aprire direttamente la chat WhatsApp oppure preparare una scheda con zone, lato, dettagli e messaggio. Il collegamento dal riepilogo precompila solo la richiesta generica. La persona sceglie se copiare i dettagli, salvare il PNG, allegarlo o condividerlo tramite il dispositivo. Nessun sistema di invio automatico o salvataggio sul server.
- La mappa è una rappresentazione schematica per descrivere dove si avverte un problema. Far rivedere le illustrazioni e i termini a Filippo. Provare la condivisione su telefoni reali prima della pubblicazione. Definire anche informativa, modalità di gestione delle richieste ed eventuale canale email.
- Font locali di Gesti in `esplorazioni/gesti/fonts`, con licenze incluse. I file della versione 0.2 sotto indicata restano separati. Gesti ne utilizza i token di base e riusa i fogli della barra e del prototipo.

## Materiale delle esplorazioni precedenti

- [Home del prototipo](esplorazioni/glass.html)
- [Pagina Parliamone](esplorazioni/parliamone.html)
- [Design system 0.2](esplorazioni/design-system/index.html) e [specifiche](esplorazioni/design-system/README.md)
- Token [CSS](esplorazioni/design-system/tokens.css) e [JSON](esplorazioni/design-system/tokens.json)
- [Decisioni di design](esplorazioni/design-decisions.md)
- [Insight dell’intervista](docs/insight_intervista_fisioterapista.md)
- [Archivio delle direzioni visive](esplorazioni/index.html)
- [Proposte di espediente creativo](esplorazioni/strade-creative.html)
- [Pacchetto ZIP delle esplorazioni](direzioni-visive-filippo.zip)

## Avvio locale

Non sono necessarie installazioni o una build. Dalla radice del repository:

```sh
python3 -m http.server 8768 --bind 127.0.0.1
```

Nel browser aprire `/` sul server locale per la homepage del redesign (oppure `/esplorazione-illustrazioni/` per gli studi illustrativi; la guida del design system precedente è in `/esplorazioni/design-system/index.html`).

## Stato della precedente versione Glass

La home include navbar in vetro satinato che collassa durante lo scroll, sei card di servizi segnaposto e una prima visita raccontata in quattro tappe. Il contatto con selezione delle macroaree del corpo è una pagina separata. Il prototipo non invia richieste e non conserva i dati del contatto dopo il ricaricamento.

Foto e servizi sono materiali di concept. Font, contenuti professionali, recapiti e flusso di invio definitivi restano da confermare. Le esplorazioni precedenti sono conservate come archivio.

Font e immagini sono locali; la licenza dei font è in [FONT-LICENSE.txt](esplorazioni/assets/FONT-LICENSE.txt). Anteprime e verifiche del prototipo sono documentate nel [README delle esplorazioni](esplorazioni/README.md).
