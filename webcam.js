(()=>{'use strict';
// Official source: https://www.les2alpes.com/hiver/live/webcams/
const btn=document.getElementById('webcamToggle');if(!btn)return;
btn.addEventListener('click',()=>{window.open('https://www.les2alpes.com/hiver/live/webcams/','_blank','noopener,noreferrer')});
btn.title='Apri le webcam ufficiali di Les 2 Alpes';btn.setAttribute('aria-label','Apri le webcam ufficiali di Les 2 Alpes');btn.removeAttribute('aria-pressed');
})();