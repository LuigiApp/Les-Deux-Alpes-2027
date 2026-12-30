# Les Deux Alpes 2027 · Ski Map

Versione **2.0.2** adattata dal pacchetto **Andalo 2027 v2.0.2**. PWA statica (MapLibre + OpenStreetMap + Open-Meteo) senza build.

## Pubblicazione
Estrarre il contenuto dello ZIP nella radice della cartella servita via **HTTPS**, ad esempio un branch GitHub Pages. Aprire `index.html` dal sito HTTPS (non dal file locale: i fetch e il service worker potrebbero non funzionare). Nessun deployment viene effettuato automaticamente.

## Dati geografici
Il browser interroga i server pubblici **Overpass (OpenStreetMap)** per piste downhill, impianti e rifugi nel rettangolo di Les Deux Alpes. I file sono scaricati alla prima apertura via Internet e archiviati in IndexedDB per un massimo di 24 ore prima di un tentativo di aggiornamento. In assenza di rete, l'app tenta di usare l'ultima copia disponibile. Se Overpass è lento, limitato o indisponibile, il caricamento può fallire; nessuna pista viene inventata o sostituita con quelle di Andalo. La mappa base MapLibre richiede una connessione, salvo eventuale cache del browser. Le geometrie OSM possono essere incomplete o differire dalla mappa ufficiale.

## Stati di apertura
Questa versione **non** attribuisce stati in tempo reale alle singole piste: OSM non fornisce aperture operative e la v2.0.2 originale si basava su un endpoint LiftRadar specifico della Paganella. Consulta il sito ufficiale: https://www.skipass-2alpes.com/en/opening . Gli orari sono per singolo impianto e settore.

## Altri contenuti
- Webcam ufficiali: https://www.les2alpes.com/hiver/live/webcams/
- Previsioni modellistiche Open-Meteo per il centro Les Deux Alpes (coordinate indicative).
- Meteo ufficiale: https://www.skipass-2alpes.com/en/weather
- Il pin centro 1650 non rappresenta un hotel o una partenza impianto specifici.

## Crediti
Dati geografici © OpenStreetMap contributors (ODbL): https://www.openstreetmap.org/copyright . Ogni redistribuzione modificata deve rispettare la licenza ODbL. Previsioni © Open-Meteo (CC BY 4.0).

## Versione 2.0.8 - dataset statico
Piste e impianti letti da les2alpes-completo.geojson (OpenSkiData, OSM), incluso nella PWA. Nessuna chiamata Overpass. 223 geometrie piste, 41 impianti. Non include rifugi nel dataset. Non sono presenti frecce direzionali. La geometria non e certificata come rappresentazione ufficiale delle piste 2027. La cartografia di base e meteo richiedono connessione.
