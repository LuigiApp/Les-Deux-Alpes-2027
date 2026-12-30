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

### 2.0.5 — frecce direzionali (30 dicembre 2026)
- Frecce per piste e impianti dal livello zoom 13.2, seguendo le convenzioni OSM sull’orientamento delle way.
- Impianti con oneway=no indicati come bidirezionali.
- Visibilità sincronizzata con i pulsanti piste e impianti.
- Direzioni indicative, non verifica operativa né dato altimetrico puntuale.

### 2.0.5 — correzione visibilità frecce
- Sostituiti glifi font con icone SVG registrate in MapLibre.
- Frecce visibili da zoom 11.5 e collisioni disattivate per le icone.

### 2.0.5 — frecce geometriche
- Frecce come segmenti GeoJSON disegnati con layer line, senza dipendenze da font o immagini SVG.
- Visibili da zoom 12; distanza circa 280 metri tra frecce.
