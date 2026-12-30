(()=>{'use strict';
// OpenStreetMap geometry, retrieved by the user's browser. No guessed ski runs or lift status.
const QUERY=`[out:json][timeout:40];(
 way["piste:type"="downhill"](44.94,6.07,45.055,6.21);
 way["aerialway"~"^(cable_car|gondola|chair_lift|drag_lift|mixed_lift|platter|t-bar|j-bar|magic_carpet|rope_tow|funicular)$"](44.94,6.07,45.055,6.21);
 node["tourism"="alpine_hut"](44.94,6.07,45.055,6.21);
);out geom;`;
const endpoints=['https://overpass.kumi.systems/api/interpreter','https://overpass.private.coffee/api/interpreter','https://overpass-api.de/api/interpreter'];
const KEY='les2alpes-osm-v202', TTL=24*3600*1000;
function db(){return new Promise((resolve,reject)=>{if(!window.indexedDB){reject(Error('IndexedDB assente'));return}const req=indexedDB.open('les2alpes-offline-v1',1);req.onupgradeneeded=()=>req.result.createObjectStore('data');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
async function cacheRead(){let d;try{d=await db();return await new Promise((resolve,reject)=>{const r=d.transaction('data','readonly').objectStore('data').get(KEY);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}catch{return null}finally{d?.close()}}
async function cacheWrite(value){let d;try{d=await db();await new Promise((resolve,reject)=>{const tx=d.transaction('data','readwrite');tx.objectStore('data').put(value,KEY);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)})}catch(e){console.warn('Cache geografica:',e.message)}finally{d?.close()}}
function convert(raw){if(!Array.isArray(raw.elements))throw Error('risposta OSM incompleta');const features=[];for(const e of raw.elements){const t=e.tags||{};let cat=null,coordinates=null;
 if(e.type==='way'&&Array.isArray(e.geometry)&&e.geometry.length>1){if(t['piste:type']==='downhill')cat='pista';else if(t.aerialway)cat='impianto';coordinates=e.geometry.map(v=>[v.lon,v.lat]);}
 else if(e.type==='node'&&t.tourism==='alpine_hut'){cat='rifugio';coordinates=[e.lon,e.lat]}
 if(!cat||!coordinates||coordinates.some?.(v=>Array.isArray(v)?!v.every(Number.isFinite):!Number.isFinite(v)))continue;
 const diff=t['piste:difficulty']||'unknown';features.push({type:'Feature',id:e.type+'/'+e.id,properties:{categoria:cat,nome:t['piste:name']||t.name||'',difficolta:diff,difficolta_it:({novice:'principianti',easy:'facile / blu',intermediate:'media / rossa',advanced:'difficile / nera',expert:'esperti',freeride:'freeride'})[diff]||'non classificata',tipologia:t.aerialway||'',bidirezionale:cat==='impianto'&&t.oneway==='no',direzione_fonte:'convenzione OSM',osm_id:e.type+'/'+e.id,fonte:'OpenStreetMap'},geometry:{type:cat==='rifugio'?'Point':'LineString',coordinates}})}
 if(!features.some(f=>f.properties.categoria==='pista')||!features.some(f=>f.properties.categoria==='impianto'))throw Error('dati insufficienti per piste o impianti');
 return {type:'FeatureCollection',features}}
async function fetchOverpass(){let last;for(const ep of endpoints){const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),46000);try{const r=await fetch(ep,{method:'POST',body:new URLSearchParams({data:QUERY}),signal:controller.signal,cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);const payload=await r.json();return convert(payload)}catch(e){last=e;console.warn('Overpass:',ep,e.message)}finally{clearTimeout(timer)}}throw last||Error('fonti OSM non disponibili')}
window.loadSkiGeoJSON=async()=>{const cached=await cacheRead();if(cached?.data&&Date.now()-cached.savedAt<TTL)return {data:cached.data,mode:'cache',savedAt:cached.savedAt};try{const data=await fetchOverpass();await cacheWrite({data,savedAt:Date.now()});return {data,mode:'live',savedAt:Date.now()}}catch(e){if(cached?.data)return {data:cached.data,mode:'cache-offline',savedAt:cached.savedAt};throw e}};
})();