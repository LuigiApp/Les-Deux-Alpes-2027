(()=>{'use strict';
const map=window.les2alpesMap;if(!map||!window.maplibregl)return;
// Approximate town centre for orientation — not the entrance of a specific hotel.
const el=document.createElement('button');el.type='button';el.className='hotel-pin';el.textContent='📍 Les 2 Alpes 1650';el.title='Centro della località (indicativo)';el.setAttribute('aria-label','Apri indicazioni al centro di Les Deux Alpes');
el.addEventListener('click',()=>{document.getElementById('detailTitle').textContent='📍 Les Deux Alpes 1650';document.getElementById('detailText').textContent='Centro della località, posizione indicativa. Non è il punto di partenza di un impianto specifico.';document.getElementById('mapsLink')?.remove();const a=document.createElement('a');a.id='mapsLink';a.className='weather-link';a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Les Deux Alpes 1650, France');a.target='_blank';a.rel='noopener noreferrer';a.textContent='🗺️ Indicazioni Google Maps ↗';document.getElementById('sheet').append(a);document.getElementById('sheet').hidden=false});
new maplibregl.Marker({element:el,anchor:'bottom'}).setLngLat([6.12548,45.0116]).addTo(map);
})();