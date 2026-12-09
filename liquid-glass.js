/* ZVEZDA_RELEASE 3.0.0-education.rc1.5.53 */
'use strict';

const zveGlass=(()=>{
 const release='3.0.0-education.rc1.5.53';
 const root=document.documentElement;
 const key='zvezda-glass-quality:'+location.pathname.replace(/index\.html$/,'');
 const choices=Object.freeze({auto:'Авто',ultra:'Ultra',balanced:'Balanced',lite:'Lite'});
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const contrast=matchMedia('(prefers-contrast: more)');
 const transparency=matchMedia('(prefers-reduced-transparency: reduce)');
 const supportsBlur=CSS.supports('backdrop-filter','blur(1px)')||CSS.supports('-webkit-backdrop-filter','blur(1px)');
 let mode='auto',downgraded=false,sampling=false,strikes=0;
 try{const saved=localStorage.getItem(key);if(Object.hasOwn(choices,saved))mode=saved;}catch{}
 function quality(){
  if(!supportsBlur||contrast.matches||transparency.matches)return 'lite';
  if(mode!=='auto')return mode;
  return downgraded||navigator.connection?.saveData?'lite':'balanced';
 }
 function apply(){
  root.dataset.glassQuality=quality();
  const badge=document.getElementById('zvGlassCurrent');
  if(badge)badge.textContent='Сейчас · '+choices[quality()];
 }
 function set(next){
  if(!Object.hasOwn(choices,next))return false;
  mode=next;
  try{localStorage.setItem(key,mode);}catch{}
  apply();
  return true;
 }
 function sample(){
  if(mode!=='auto'||quality()!=='balanced'||document.hidden||sampling||motion.matches)return;
  sampling=true;
  let previous,frames=0,slow=0;
  const frame=now=>{
   if(document.hidden||mode!=='auto'){sampling=false;return;}
   if(previous!==undefined){frames++;if(now-previous>25)slow++;}
   previous=now;
   if(frames<18){requestAnimationFrame(frame);return;}
   sampling=false;
   if(slow>=6)strikes++;
   else strikes=0;
   if(strikes>=2){downgraded=true;apply();}
  };
  requestAnimationFrame(frame);
 }
 for(const preference of [contrast,transparency])preference.addEventListener?.('change',apply);
 navigator.connection?.addEventListener?.('change',apply);
 document.addEventListener('visibilitychange',()=>root.toggleAttribute('data-glass-paused',document.hidden));
 window.addEventListener('storage',event=>{
  if(event.key!==key)return;
  mode=Object.hasOwn(choices,event.newValue)?event.newValue:'auto';
  apply();
  document.querySelectorAll('[data-action="glassQuality"]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.id===mode)));
 });
 apply();
 return {release,choices,set,quality,sample,get mode(){return mode;}};
})();
