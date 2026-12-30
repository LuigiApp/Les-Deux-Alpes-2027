(()=>{'use strict';
// Dataset statico, incluso nel pacchetto. Nessuna interrogazione Overpass.
window.loadSkiGeoJSON=async()=>{
 const response=await fetch('./les2alpes-completo.geojson',{cache:'default'});
 if(!response.ok)throw Error('GeoJSON locale non disponibile (HTTP '+response.status+')');
 const data=await response.json();
 if(data.type!=='FeatureCollection'||!Array.isArray(data.features)||!data.features.length)throw Error('GeoJSON non valido');
 return {data,mode:'static',savedAt:Date.parse('2026-12-02T00:00:00Z')};
};
})();
