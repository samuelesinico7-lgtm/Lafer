# Sito Lafer Group

Sito statico (Astro + GSAP) con un solo elemento lato server: il modulo di contatto in PHP.

## Pubblicare
1. Copia tutto il contenuto di `dist/` nella cartella pubblica di un hosting Apache con PHP 8.1 o superiore, compreso il file nascosto `.htaccess`.
2. In `api/config.php` controlla la casella che riceve le richieste e il mittente. Il mittente deve essere un indirizzo che il server può usare per spedire.
3. Invia una richiesta di prova da `/contatti/`.

`.htaccess` contiene cache, compressione, pagina 404 e i reindirizzamenti dai 55 indirizzi del sito precedente. Su Nginx va tradotto nella configurazione del server.

## Modificare
Serve Node 22 o superiore.

Nel pacchetto dei sorgenti mancano i PDF, per tenerlo leggero: prima di iniziare copia `dist/documenti/` in `public/documenti/`. Le immagini ottimizzate si rigenerano da sole alla prima `npm run build`, che per questo dura qualche minuto; le successive durano pochi secondi.

    npm install
    npm run dev       # anteprima su http://localhost:4321
    npm run build     # genera dist/
    npm run images    # rigenera AVIF e WebP dopo aver aggiunto foto in media/
    npm run icone     # rigenera icone e immagini social

| Cosa | Dove |
| --- | --- |
| Prodotti: testi, specifiche, dimensioni | `src/data/prodotti.ts` |
| Azienda, contatti, storia, servizi | `src/data/azienda.ts` |
| Prove e norme | `src/data/prove.ts` |
| Video | `src/data/video.ts` |
| Documenti da scaricare | `public/documenti/` e `src/data/documenti.json` |
| Menu | `src/data/nav.ts` |
| Colori, caratteri, spaziature | `src/styles/global.css` |
| Animazioni comuni | `src/scripts/moto.ts` |
| Scene delle singole sezioni | `src/scripts/scene/` |

Un prodotto aggiunto in `prodotti.ts` genera da solo la pagina e la voce nel modulo. Per farlo comparire nel catalogo e nel menu va inserito anche nella sua divisione, nello stesso file.

## Animazioni
Gli effetti comuni si attivano con attributi HTML: `data-titolo`, `data-parole`, `data-sale`, `data-entra`, `data-espandi`, `data-par`, `data-conta`. Le scene complesse sono file separati, richiamati con `data-scena="nome"` e caricati solo nelle pagine che li usano. Con «riduci movimento» attivo nel sistema il sito resta completo e fermo.
