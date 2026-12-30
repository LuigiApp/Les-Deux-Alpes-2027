# Changelog — Les Deux Alpes 2027

## 2.0.2 — adattamento da Andalo 2027 v2.0.2 (30 dicembre 2026)
- Cartografia spostata su Les Deux Alpes; caricamento diretto delle piste e degli impianti da OpenStreetMap tramite Overpass; fallback a cache IndexedDB.
- Colori piste, labels, schede, GPS manuale e quattro controlli basati su Andalo 2.0.2.
- Webcam ufficiali Les Deux Alpes, meteo Open-Meteo, link ufficiale aperture e orari.
- Copertina/icona nuove; indicatore sempre visibile per il centro della località invece degli hotel di Andalo.
- Eliminata la dipendenza dai dati e dagli endpoint specifici della Paganella.

## Limitazioni
- I dati OSM non certificano aperture/chiusure e possono essere incompleti.
- Il caricamento iniziale richiede rete e disponibilità dei server Overpass; cartografia base online.
- Nessuno stato live è attribuito arbitrariamente ai singoli tracciati.

### 2.0.8 - GeoJSON statico
- Sostituito Overpass con les2alpes-completo.geojson in bundle e cache service worker v208.
- Mantenuti mappa, pulsanti, GPS, meteo, webcam, PWA.
- Direzioni non visualizzate, stato aperture non certificato.
