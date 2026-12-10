/* Fotografías originales del carrusel y alternativa local si no hay conexión. */
(()=>{
"use strict";
const photos=[
  {
    "src": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=85",
    "alt": "Look urbano amarillo",
    "fallback": "assets/catalogo/top_blanco.png"
  },
  {
    "src": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=85",
    "alt": "Look casual elegante",
    "fallback": "assets/catalogo/blazer_beige.png"
  },
  {
    "src": "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=88",
    "alt": "Look blazer de moda",
    "fallback": "assets/catalogo/chaqueta_denim.png"
  },
  {
    "src": "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=85",
    "alt": "Look vestido de verano",
    "fallback": "assets/catalogo/vestido_floral.png"
  },
  {
    "src": "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=85",
    "alt": "Look de temporada",
    "fallback": "assets/catalogo/abrigo_clasico.png"
  },
  {
    "src": "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=600&q=85",
    "alt": "Look femenino moderno",
    "fallback": "assets/catalogo/top_contraste.png"
  },
  {
    "src": "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=600&q=85",
    "alt": "Look editorial urbano",
    "fallback": "assets/catalogo/pantalon_wide_leg.png"
  },
  {
    "src": "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=85",
    "alt": "Look de moda femenina",
    "fallback": "assets/catalogo/cardigan_lila.png"
  },
  {
    "src": "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=600&q=85",
    "alt": "Look minimalista de temporada",
    "fallback": "assets/catalogo/pantalon_sastre.png"
  },
  {
    "src": "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=600&q=85",
    "alt": "Look elegante femenino",
    "fallback": "assets/catalogo/vestido_negro.png"
  },
  {
    "src": "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=600&q=85",
    "alt": "Look urbano contemporáneo",
    "fallback": "assets/catalogo/jeans_clasico.png"
  },
  {
    "src": "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=600&q=85",
    "alt": "Look editorial de pasarela",
    "fallback": "assets/catalogo/vestido_rojo.png"
  }
];
const $=id=>document.getElementById(id);
const root=$('circleEditorial'),stage=$('circleStage'),portals=[...stage.querySelectorAll('.circle-portal')],viewer=$('circleViewer');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const motion=()=>!reduced.matches&&!document.body.classList.contains('fx-off');
const duration=6500;
const stories=[
 ['Tu estilo, tus reglas.','La moda comienza cuando te atreves a expresar quién eres.'],
 ['Elegancia sin esfuerzo.','Descubre prendas versátiles que acompañan cada momento de tu día.'],
 ['El poder de los detalles.','Una silueta, una textura o un color pueden transformar tu look.'],
 ['Viste tu esencia.','Explora nuevas formas de combinar las prendas que más te gustan.'],
 ['Una mirada diferente.','Inspírate en las tendencias y adáptalas a tu personalidad.'],
 ['Menos límites, más estilo.','Encuentra nuevas combinaciones antes de decidir qué vestir.'],
 ['Tu armario, reinventado.','Prueba nuevas ideas sin perder aquello que te hace única.'],
 ['Moda en movimiento.','Experimenta con siluetas y colores para cada ocasión.'],
 ['La belleza de lo simple.','Las prendas esenciales también pueden crear looks memorables.'],
 ['Tu momento de brillar.','Descubre un estilo que se sienta auténticamente tuyo.'],
 ['Atrévete a combinar.','El contraste de formas y tonos abre nuevas posibilidades.'],
 ['Imagina. Prueba. Viste.','ModIA te permite visualizar una prenda en tu fotografía antes de elegirla.']
];
let index=0, elapsed=0, last=0, paused=false, hover=false, visible=false, dragging=null, ignoreClickUntil=0, viewIndex=0, viewToken=0, viewFocus=null;
const memo=new Map();
function load(i){
 if(memo.has(i))return memo.get(i);
 const p=photos[i];const promise=new Promise(resolve=>{
   const image=new Image();let settled=false;let timeout;
   function done(fallback){if(settled)return;settled=true;clearTimeout(timeout);image.onload=image.onerror=null;resolve({src:fallback?p.fallback:p.src,alt:fallback?'Prenda de la colección ModIA (alternativa local)':p.alt,fallback});}
   image.onload=()=>done(false);image.onerror=()=>done(true);timeout=setTimeout(()=>done(true),4500);image.src=p.src;
 });memo.set(i,promise);promise.then(result=>{if(result.fallback)setTimeout(()=>{if(memo.get(i)===promise)memo.delete(i);},30000);});return promise;
}
const wrap=i=>(i%photos.length+photos.length)%photos.length;
function paint(portal,i,first){
 const token=(portal._token||0)+1;portal._token=token;
 const media=portal.querySelector('.circle-media');const p=photos[i];
 const story=portal.parentElement.querySelector('.circle-story');
 function updateStory(animate){
  portal.dataset.photo=i;
  story.querySelector('.circle-story-kicker').textContent='MODIA / '+String(i+1).padStart(2,'0');
  story.querySelector('h3').textContent=stories[i][0];story.querySelector('p').textContent=stories[i][1];
  if(animate&&motion()){story.classList.remove('story-in');void story.offsetWidth;story.classList.add('story-in');}
 }
 if(first)updateStory(false);
 // A local image is immediately available on first render, including offline use.
 if(!media.children.length){const img=document.createElement('img');img.src=p.fallback;img.alt='';img.className='circle-frame circle-local';media.append(img);}
 portal.querySelector('.circle-photo-name').textContent=p.alt;portal.setAttribute('aria-label','Ampliar: '+p.alt);
 load(i).then(result=>{
  if(portal._token!==token)return;
  if(!first)updateStory(true);
  const frame=document.createElement('img');frame.alt='';frame.src=result.src;frame.className='circle-frame'+(result.fallback?' circle-local':'');
  portal.querySelector('.circle-photo-name').textContent=result.fallback?'Colección ModIA · vista alternativa':result.alt;
  portal.setAttribute('aria-label','Ampliar: '+result.alt);
  const previous=media.lastElementChild;
  while(media.children.length>1)media.firstElementChild.remove();
  media.append(frame);
  if(previous&&motion()&&!first){frame.classList.add('circle-in');const clean=()=>{if(previous.parentNode===media&&previous!==media.lastElementChild)previous.remove();frame.classList.remove('circle-in');};frame.addEventListener('animationend',clean,{once:true});setTimeout(clean,1600);}
  else if(previous)previous.remove();
 });
}
function render(first=false,announce=false){
 portals.forEach((p,k)=>paint(p,wrap(index+k),first));
 if(announce)$('circleStatus').textContent=`Mostrando estilos ${index+1} y ${wrap(index+1)+1} de ${photos.length}`;
 elapsed=0;root.style.setProperty('--circle-progress','0');
 [2,3].forEach(k=>load(wrap(index+k)));
}
function step(dir,announce=true){index=wrap(index+dir*2);render(false,announce);}
function sync(){ /* Motion follows the system preference. */ }
root.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true;});root.addEventListener('pointerleave',()=>hover=false);
root.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1);}});
stage.addEventListener('pointerdown',e=>{if(e.button!==0)return;dragging={id:e.pointerId,x:e.clientX,y:e.clientY};});
stage.addEventListener('pointerup',e=>{if(!dragging||dragging.id!==e.pointerId)return;const dx=e.clientX-dragging.x,dy=e.clientY-dragging.y;dragging=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.25){ignoreClickUntil=performance.now()+400;step(dx<0?1:-1);}});
stage.addEventListener('pointercancel',()=>dragging=null);stage.addEventListener('pointerleave',()=>dragging=null);
function view(i){viewIndex=wrap(i);const token=++viewToken;const p=photos[viewIndex];const img=$('circleLarge');img.src=p.fallback;img.alt='Prenda de la colección ModIA';$('circleViewerTitle').textContent=p.alt;$('circleViewerNote').textContent=`${viewIndex+1} / ${photos.length}`;load(viewIndex).then(result=>{if(token!==viewToken||!viewer.open)return;img.src=result.src;img.alt=result.alt;$('circleViewerTitle').textContent=result.alt;});}
portals.forEach(p=>p.addEventListener('click',()=>{if(performance.now()<ignoreClickUntil)return;viewFocus=p;viewer.showModal();view(Number(p.dataset.photo));}));
$('circleClose').onclick=()=>viewer.close();$('circleViewPrev').onclick=()=>view(viewIndex-1);$('circleViewNext').onclick=()=>view(viewIndex+1);
viewer.addEventListener('click',e=>{if(e.target===viewer){const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close();}});
viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();view(viewIndex+(e.key==='ArrowRight'?1:-1));}});
viewer.addEventListener('close',()=>{viewToken++;viewFocus?.focus({preventScroll:true});});
const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;document.body.classList.toggle('circle-in-view',visible);},{threshold:.12});io.observe(root);
// The opening animation starts when the gallery actually enters the viewport after the boutique doors open.
let revealed=false;
function tick(now){const dt=Math.min(Math.max(0,now-last),100);last=now;const unlocked=!document.body.classList.contains('boutique-locked');
 if(visible&&unlocked&&!revealed){revealed=true;if(motion())root.classList.add('circle-reveal');}
 if(visible&&unlocked&&!document.hidden&&!paused&&motion()&&!dragging&&!viewer.open&&!root.querySelector(':focus-visible')){elapsed+=dt;if(elapsed>=duration)step(1,false);}
 root.style.setProperty('--circle-progress',String(Math.min(1,elapsed/duration)));
 if(visible&&motion()&&unlocked){const r=stage.getBoundingClientRect();const y=Math.max(-24,Math.min(24,(innerHeight/2-r.top-r.height/2)*.06));stage.style.setProperty('--circle-scroll',`${y}px`);}else stage.style.setProperty('--circle-scroll','0px');
 requestAnimationFrame(tick);
}
reduced.addEventListener?.('change',sync);new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
render(true);sync();requestAnimationFrame(tick);
})();
