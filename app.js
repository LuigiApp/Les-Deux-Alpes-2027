(()=>{
'use strict';console.info('Les Deux Alpes 2027 — base Andalo v2.0.2');
const $=s=>document.querySelector(s),notice=$('#notice'),sheet=$('#sheet');
function warn(t){notice.textContent=t;notice.hidden=false}
if(!window.maplibregl){warn('Mappa non disponibile: verifica la connessione Internet.');return}
const map=new maplibregl.Map({container:'map',style:'https://tiles.openfreemap.org/styles/liberty',center:[6.12548,45.0116],zoom:12.1,attributionControl:true});
window.les2alpesMap=map;
map.addControl(new maplibregl.NavigationControl({showCompass:false}),'top-right');
let ready=false,geoMarker=null;
const show={pista:true,impianto:true,rifugio:false};
const colors=['match',['get','difficolta'],'novice','#28a55d','easy','#1678e6','intermediate','#e0443c','advanced','#1b2530','expert','#1b2530','freeride','#8a45bd','#888c96'];
const named=category=>['all',['==',['get','categoria'],category],['has','nome'],['!=',['get','nome'],'']];
function details(p,feature){$('#detailTitle').textContent=p.nome||'Tracciato senza nome';let text=p.categoria==='pista'?'Difficoltà: '+(p.difficolta_it||p.difficolta||'non classificata'):p.categoria==='impianto'?'Tipologia: '+(p.tipologia||'non indicata'):'Punto di ristoro';if(p.codice)text+=' · Codice: '+p.codice;if(p.numero)text+=' · N. '+p.numero;if(p.categoria==='pista'||p.categoria==='impianto')text+=' · Stato: '+(p.stato_live==='closed'?'CHIUSO':p.stato_live==='open'?'aperto':'non verificato');$('#detailText').textContent=text;document.getElementById('mapsLink')?.remove();if(p.categoria==='rifugio'){const c=feature?.geometry?.coordinates;const url=Array.isArray(c)&&c.length===2?'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(c[1]+','+c[0]):null;if(url){const a=document.createElement('a');a.id='mapsLink';a.className='weather-link';a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='🗺️ Apri in Google Maps ↗';sheet.append(a)}}sheet.hidden=false}
$('#close').addEventListener('click',()=>sheet.hidden=true);
async function init(){try{
const result=await window.loadSkiGeoJSON();const data=result.data;document.getElementById('liftStatus').textContent='Stati da verificare sul sito ufficiale · OSM '+new Date(result.savedAt).toLocaleDateString('it-IT')+(result.mode==='cache-offline'?' (cache offline)':'');if(data.type!=='FeatureCollection'||!Array.isArray(data.features))throw Error('GeoJSON non valido');
const tally={pista:0,impianto:0,rifugio:0};for(const f of data.features)if(tally[f.properties?.categoria]!==undefined)tally[f.properties.categoria]++;
$('#count').textContent=tally.pista+' tratti · '+tally.impianto+' impianti · '+tally.rifugio+' ristori';
map.addSource('ski',{type:'geojson',data});window.les2alpesGeojson=data;window.dispatchEvent(new Event('les2alpes-data-ready'));
map.addLayer({id:'pista',type:'line',source:'ski',filter:['==',['get','categoria'],'pista'],layout:{'line-join':'round','line-cap':'round'},paint:{'line-color':['case',['==',['get','stato_live'],'closed'],'#9299a2',colors],'line-width':['interpolate',['linear'],['zoom'],10,2.5,14,5,17,9],'line-opacity':.95}});
map.addLayer({id:'impianto',type:'line',source:'ski',filter:['==',['get','categoria'],'impianto'],paint:{'line-color':['case',['==',['get','stato_live'],'closed'],'#9299a2','#7a2b96'],'line-width':['interpolate',['linear'],['zoom'],10,2,15,4],'line-dasharray':[2,1.4]}});
// Frecce geometriche GeoJSON: indipendenti da font, sprite e SVG del browser.
// Punte costruite su ogni tracciato in coordinate metriche locali.
function arrowHeads(data){
 const heads=[];
 const add=(a,b,category,id,reverse=false)=>{
  const lat=(a[1]+b[1])/2*Math.PI/180;
  const mx=111320*Math.cos(lat),my=111320;
  const dx=(b[0]-a[0])*mx,dy=(b[1]-a[1])*my,len=Math.hypot(dx,dy);
  if(len<0.01)return;
  const ux=dx/len,uy=dy/len;
  const tip=b,arm=18,wing=9;
  const v1=[tip[0]+(-ux*arm-uy*wing)/mx,tip[1]+(-uy*arm+ux*wing)/my];
  const v2=[tip[0]+(-ux*arm+uy*wing)/mx,tip[1]+(-uy*arm-ux*wing)/my];
  heads.push({type:'Feature',properties:{categoria:category,osm_id:id},geometry:{type:'MultiLineString',coordinates:[[v1,tip],[v2,tip]]}});
 };
 for(const feat of data.features){
  const cat=feat.properties?.categoria;if(!['pista','impianto'].includes(cat)||feat.geometry?.type!=='LineString')continue;
  const c=feat.geometry.coordinates;if(c.length<2)continue;
  let cum=0,next=140;const spacing=280;
  for(let i=1;i<c.length;i++){
   const a=c[i-1],b=c[i],lat=(a[1]+b[1])/2*Math.PI/180;
   const d=Math.hypot((b[0]-a[0])*111320*Math.cos(lat),(b[1]-a[1])*111320);
   if(d<.01)continue;
   while(cum+d>=next){const t=(next-cum)/d;
    const tip=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
    const backT=Math.max(0,t-18/d);
    const back=[a[0]+(b[0]-a[0])*backT,a[1]+(b[1]-a[1])*backT];
    add(back,tip,cat,feat.properties.osm_id);
    if(cat==='impianto'&&feat.properties.bidirezionale===true)add(tip,back,cat,feat.properties.osm_id);
    next+=spacing;
   }
   cum+=d;
  }
 }
 return {type:'FeatureCollection',features:heads};
}
map.addSource('direction-arrows',{type:'geojson',data:arrowHeads(data)});
for(const [id,cat,color] of [['pista-direzione','pista','#163e55'],['impianto-direzione','impianto','#75299a']]){
 map.addLayer({id,type:'line',source:'direction-arrows',filter:['==',['get','categoria'],cat],minzoom:12,
 layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':color,'line-width':['interpolate',['linear'],['zoom'],12,2.4,15,4.5],'line-opacity':1}});
}
map.addLayer({id:'rifugio',type:'circle',layout:{visibility:'none'},source:'ski',filter:['==',['get','categoria'],'rifugio'],paint:{'circle-radius':['interpolate',['linear'],['zoom'],10,5,15,9],'circle-color':'#f2a21b','circle-stroke-width':2,'circle-stroke-color':'#fff'}});
map.addLayer({id:'pista-label',type:'symbol',source:'ski',filter:named('pista'),minzoom:12.5,layout:{'symbol-placement':'line','symbol-spacing':340,'text-field':['get','nome'],'text-font':['Noto Sans Regular'],'text-size':['interpolate',['linear'],['zoom'],12.5,10,15,13,17,15],'text-max-angle':35,'text-rotation-alignment':'map','text-keep-upright':true,'text-padding':8},paint:{'text-color':'#172b39','text-halo-color':'#ffffff','text-halo-width':2.2}});
map.addLayer({id:'impianto-label',type:'symbol',source:'ski',filter:named('impianto'),minzoom:12.3,layout:{'symbol-placement':'line','symbol-spacing':420,'text-field':['get','nome'],'text-font':['Noto Sans Regular'],'text-size':['interpolate',['linear'],['zoom'],12.3,10,15,12,17,14],'text-max-angle':40,'text-rotation-alignment':'map','text-keep-upright':true,'text-padding':8},paint:{'text-color':'#5d1779','text-halo-color':'#fff','text-halo-width':2.3}});
map.addLayer({id:'rifugio-label',type:'symbol',source:'ski',filter:named('rifugio'),minzoom:11.5,layout:{visibility:'none','text-field':['get','nome'],'text-font':['Noto Sans Regular'],'text-size':['interpolate',['linear'],['zoom'],11.5,11,15,13,17,15],'text-anchor':'left','text-offset':[1.1,0],'text-optional':true,'text-padding':3,'text-max-width':13},paint:{'text-color':'#57340a','text-halo-color':'#fff','text-halo-width':2.5}});
for(const id of ['pista','impianto','rifugio','pista-label','impianto-label','rifugio-label']){map.on('click',id,e=>{if(e.features?.length)details(e.features[0].properties||{},e.features[0])});map.on('mouseenter',id,()=>map.getCanvas().style.cursor='pointer');map.on('mouseleave',id,()=>map.getCanvas().style.cursor='')}
const bounds=new maplibregl.LngLatBounds();function visit(c){if(typeof c[0]==='number')bounds.extend(c);else for(const v of c)visit(v)}for(const f of data.features)if(f.geometry?.coordinates)visit(f.geometry.coordinates);if(!bounds.isEmpty())map.fitBounds(bounds,{padding:{top:110,bottom:135,left:30,right:30},maxZoom:14.3,duration:0});ready=true;
}catch(e){warn('Dati OSM non disponibili: '+e.message+' · usa la mappa ufficiale dal collegamento in alto.')}}
map.on('load',init);map.on('error',e=>{if(!ready&&e.error)warn('Cartografia non disponibile. Controlla la connessione Internet.')});
document.querySelectorAll('[data-layer]').forEach(b=>b.addEventListener('click',()=>{const id=b.dataset.layer;show[id]=!show[id];b.setAttribute('aria-pressed',String(show[id]));for(const layer of [id,id+'-label',id+'-direzione'])if(map.getLayer(layer))map.setLayoutProperty(layer,'visibility',show[id]?'visible':'none')}));
$('#reset').addEventListener('click',()=>map.flyTo({center:[6.12548,45.0116],zoom:12.1}));
$('#gps').addEventListener('click',()=>{if(!navigator.geolocation){warn('GPS non disponibile su questo dispositivo.');return}navigator.geolocation.getCurrentPosition(pos=>{const c=[pos.coords.longitude,pos.coords.latitude];if(geoMarker)geoMarker.remove();geoMarker=new maplibregl.Marker({color:'#1475c9'}).setLngLat(c).addTo(map);map.flyTo({center:c,zoom:15})},err=>warn('Impossibile ottenere la posizione: '+err.message),{enableHighAccuracy:true,timeout:12000,maximumAge:15000})});
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
})();
