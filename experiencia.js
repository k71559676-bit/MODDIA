/* ModIA · siete mejoras, sin API adicional */
(()=>{
'use strict';
const $=id=>document.getElementById(id), el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n;};
const btn=(txt,fn)=>{const n=el('button',txt);n.type='button';n.addEventListener('click',fn);return n;};
const image=(src,alt='')=>{const n=el('img');n.src=src;n.alt=alt;return n;};
const item=id=>garments.find(g=>g.id===id), scrollToEl=n=>n?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
const jump=id=>scrollToEl($(id));
document.querySelectorAll('[data-jump]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.focus==='garment'){scrollToEl(document.querySelector('.garment-workspace'));}else jump(b.dataset.jump);}));
const matching={coat:['trousers','top-white','jeans'],blazer:['trousers','top-black','wide-leg'],cardigan:['jeans','top-white','skirt'],jacket:['jeans','top-contrast','skirt'],jeans:['cardigan','top-white','jacket'],trousers:['blazer','top-black','top-pink'],'wide-leg':['top-asymmetric','blazer','top-bluegray'],skirt:['top-pink','top-white','cardigan'],'skirt-blue':['top-white','top-bluegray','top-asymmetric'],sweater:['jeans','skirt','trousers'],'top-white':['jeans','skirt-blue','trousers'],'top-contrast':['jeans','skirt','jacket'],'top-black':['wide-leg','trousers','blazer'],'dress-floral':['cardigan','blazer'],'dress-black':['blazer','coat'],'dress-red':['blazer','coat'],'dress-champagne':['blazer','coat'],'top-bluegray':['wide-leg','skirt-blue','trousers'],'top-pink':['skirt','wide-leg','cardigan'],'top-asymmetric':['wide-leg','skirt-blue','trousers']};
const styles={Vestidos:'Elegante · una pieza',Tops:'Versátil · parte superior',Abrigos:'En capas · exterior',Pantalones:'Versátil · parte inferior',Faldas:'Femenino · parte inferior',Propuestas:'Propuesta personal'};
const occasions={'Fiesta':['dress-red','dress-champagne','dress-black'],'Universidad':['cardigan','jeans','top-contrast','jacket'],'Trabajo':['blazer','trousers','wide-leg','coat'],'Cita romántica':['top-pink','skirt','dress-floral','dress-champagne'],'Salida casual':['jacket','jeans','top-white','sweater']};
function select(g){if(!g)return;if(selectedGarment?.id!==g.id)selectCatalogItem(g);showToast(g.name+' seleccionada');jump('probador');}
window.modiaDecorateTile=(tile,g,duplicate)=>{const tag=btn('Etiqueta ↗',e=>{e.stopPropagation();openGarmentLightbox(g,g.image)});tag.className='mx-tag';tag.setAttribute('aria-label','Ver etiqueta de '+g.name);if(duplicate)tag.tabIndex=-1;tile.append(tag);};
window.modiaLabel=g=>{const box=$('mxLabel');box.replaceChildren(el('b',styles[g.category]||'Prenda'));const combos=(matching[g.id]||[]).map(item).filter(Boolean);box.append(el('p',combos.length?'Combina con: '+combos.map(x=>x.name).join(', ')+'.':'Experimenta con prendas de colores neutros.'));};
renderGarments(currentCategory);
const dialog=$('mxDialog'), body=$('mxDialogBody');let previousFocus=null;
function open(title){if(!dialog.open)previousFocus=document.activeElement;$('mxDialogTitle').textContent=title;body.replaceChildren();if(!dialog.open)dialog.showModal();}
$('mxClose').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{body.replaceChildren();if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true});});
const mascot=document.querySelector('.vst-mascot-sidecard'), mt=el('div',undefined,'mx-mascot-tools');
const speechAvailable='speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
const greeting='Hola, bienvenida a ModIA. Soy tu asesora de estilo. Descubre nuevas combinaciones, experimenta con la moda y encuentra un look que refleje tu esencia.';
const greetingAudio=new Audio('assets/ui/bienvenida-femenina.mp3'); greetingAudio.preload='auto'; greetingAudio.volume=.82;
let welcoming=false, voiceOn=true, unlocked=false, speechToken=0, lastSpoken='', utterance=null, preferredVoice='', speechTimer=null, voiceStartTimer=null;
try{preferredVoice=localStorage.getItem('modia_voice_uri')||'';}catch{}
const voiceEvent=on=>document.dispatchEvent(new CustomEvent('modia:speaking',{detail:on}));
// SpeechSynthesisVoice does not expose gender. Prefer known female Spanish voices;
// let the visitor audition and select any installed Spanish voice.
// Solo voces femeninas españolas identificables; nunca usar la voz predeterminada a ciegas.
const feminine=/(sabina|helena|laura|monica|mónica|paulina|angelica|angélica|ximena|lucia|lucía|elvira|paloma|marisol|salom[eé]|camila|catalina|dalia|valentina|fernanda|isabel|ines|inés|sofia|sofía|luna|female|mujer|femenin|estela|beatriz|ariana|renata|abril|alba|ramona|lorena|marta|marina|esperanza|maria|maría|gabriela|andrea|adriana|nuria|carmen|teresa|rosa|julieta|gloria|lourdes|emilia|melanie|melany|belkys|vanessa|ver[oó]nica|jimena|xime|daniela|juana|karla|karina|patricia|reina|andina|isidora)/i;
const spanishVoices=()=>speechAvailable?speechSynthesis.getVoices().filter(v=>/^es(?:[-_]|$)/i.test(v.lang)):[];
const femaleVoices=()=>spanishVoices().filter(v=>feminine.test(v.name));
function getSpanishVoice(){const voices=femaleVoices();return voices.find(v=>v.voiceURI===preferredVoice)||voices.find(v=>/^es[-_]pe/i.test(v.lang)&&/natural|online|premium|enhanced/i.test(v.name))||voices.find(v=>/natural|online|premium|enhanced/i.test(v.name))||voices.find(v=>/^es[-_]pe/i.test(v.lang))||voices[0]||null;}
if(speechAvailable)speechSynthesis.getVoices();
function playGreetingFallback(){if(!voiceOn)return;welcoming=true;greetingAudio.currentTime=0;greetingAudio.play().catch(()=>{welcoming=false;voiceEvent(false);showToast('Activa el audio desde el icono de música para escuchar la bienvenida.');});}
greetingAudio.addEventListener('playing',()=>voiceEvent(true));
greetingAudio.addEventListener('ended',()=>{welcoming=false;voiceEvent(false);});
greetingAudio.addEventListener('error',()=>{welcoming=false;voiceEvent(false);});
function syncVoice(){voice.setAttribute('aria-pressed',String(voiceOn));voice.textContent=voiceOn?'Voz: activa':'Voz: apagada';}
function stopVoice(){++speechToken;clearTimeout(speechTimer);clearTimeout(voiceStartTimer);welcoming=false;greetingAudio.pause();voiceEvent(false);if(speechAvailable)speechSynthesis.cancel();utterance=null;}
function speak(msg,force=false){if(!voiceOn||!unlocked||!msg||(!force&&(welcoming||msg===lastSpoken)))return;const chosen=getSpanishVoice();if(!chosen){if(msg===greeting){stopVoice();playGreetingFallback();}return;}stopVoice();lastSpoken=msg;welcoming=msg===greeting;const token=speechToken;const u=new SpeechSynthesisUtterance(msg);utterance=u;u.voice=chosen;u.lang=chosen.lang;u.rate=.91;u.pitch=1.04;u.volume=.86;
 const finish=()=>{if(token!==speechToken)return;clearTimeout(voiceStartTimer);welcoming=false;voiceEvent(false);utterance=null;};
 const fallback=()=>{if(token!==speechToken)return;const isGreeting=msg===greeting;stopVoice();lastSpoken='';if(isGreeting)playGreetingFallback();};
 u.onstart=()=>{if(token===speechToken){clearTimeout(voiceStartTimer);voiceEvent(true);}};u.onend=finish;u.onerror=e=>{if(token!==speechToken)return;if(e.error==='interrupted'||e.error==='canceled')finish();else fallback();};
 try{speechSynthesis.resume();speechSynthesis.speak(u);voiceStartTimer=setTimeout(()=>{if(token===speechToken)fallback();},4500);}catch{fallback();}
}
const voice=btn('Voz: activa',()=>{unlocked=true;voiceOn=!voiceOn;syncVoice();lastSpoken='';if(voiceOn)speak('¡Hola! Soy tu asesora de estilo de ModIA. Estoy aquí para ayudarte a descubrir tu mejor look.',true);else stopVoice();});voice.disabled=false;syncVoice();
// Voice audition is a direct user gesture, and the selection is saved on this device.
const voiceSettings=btn('Ajustar voz',()=>{open('La voz de tu asesora');body.append(el('p','Elige una voz femenina en español disponible en tu dispositivo. Si no hay una, la bienvenida utiliza el audio femenino sintético incluido.'));const label=el('label','Voz de la asesora','mx-voice-label');const selectVoice=el('select',undefined,'mx-voice-select');selectVoice.setAttribute('aria-label','Voz en español');label.append(selectVoice);const info=el('p','','mx-voice-note');function fill(){const voices=femaleVoices();selectVoice.replaceChildren();const auto=el('option','Automática · voz femenina');auto.value='';selectVoice.append(auto);for(const v of voices){const opt=el('option',v.name+' · '+v.lang+(feminine.test(v.name)?' · sugerida':''));opt.value=v.voiceURI;selectVoice.append(opt);}selectVoice.value=voices.some(v=>v.voiceURI===preferredVoice)?preferredVoice:'';info.textContent=voices.length?(getSpanishVoice()?'Voz preferida: '+getSpanishVoice().name+'. Puedes probar otra si lo deseas.':'No se reconoce una voz femenina por su nombre. Elige una voz y escúchala.'):'No se detectan voces femeninas compatibles. La bienvenida cuenta con un audio sintético de respaldo.';}fill();selectVoice.onchange=()=>{preferredVoice=selectVoice.value;try{localStorage.setItem('modia_voice_uri',preferredVoice);}catch{}fill();};const preview=btn('▶ Escuchar voz',()=>{unlocked=true;voiceOn=true;syncVoice();speak(greeting,true);});body.append(label,info,preview);if(speechAvailable){const refresh=()=>{if(selectVoice.isConnected)fill();else speechSynthesis.removeEventListener('voiceschanged',refresh);};speechSynthesis.addEventListener('voiceschanged',refresh);dialog.addEventListener('close',()=>speechSynthesis.removeEventListener('voiceschanged',refresh),{once:true});}});voiceSettings.disabled=false;
document.addEventListener('modia:entrance',()=>{unlocked=true;if(voiceOn)speak(greeting,true);});mascot?.querySelector('.vst-result-mascot')?.addEventListener('click',()=>{unlocked=true;});
document.addEventListener('modia:mascotmessage',e=>{if(!voiceOn||!unlocked||welcoming)return;clearTimeout(speechTimer);speechTimer=setTimeout(()=>speak(e.detail),180);});
function say(msg){const m=$('vstMascotMessage');if(m)m.textContent=msg;document.dispatchEvent(new CustomEvent('modia:mascotmessage',{detail:msg}));speak(msg);}
function recommendations(box,occasion){document.dispatchEvent(new CustomEvent("modia:occasion",{detail:occasion}));const list=(occasions[occasion]||[]).map(item).filter(Boolean).slice(0,3);box.replaceChildren(el('p','Ideas para '+occasion.toLowerCase()+':'));const row=el('div',undefined,'mx-rec-list');for(const g of list){const card=el('div',undefined,'mx-mini');card.append(image(g.image,g.name),el('b',g.name),el('small',g.price),btn('Probar',()=>{dialog.close();select(g)}));row.append(card);}box.append(row);say('Para '+occasion.toLowerCase()+', te recomiendo '+list.map(g=>g.name).join(', ')+'.');}
const assistant=btn('Asesórame',()=>{unlocked=true;open('Tu asesora de estilo');body.append(el('p','¿Para qué ocasión vamos a vestirnos hoy?'));const a=el('div',undefined,'mx-actions'),r=el('div');for(const occasion of Object.keys(occasions))a.append(btn(occasion,()=>recommendations(r,occasion)));body.append(a,r);});mt.append(assistant,voice,voiceSettings);mascot?.append(mt);if($('mxAssistant'))$('mxAssistant').onclick=()=>assistant.click();
// Original upbeat boutique groove: soft house/pop, 112 BPM, no external recording.
// The scheduler only creates notes immediately ahead of playback; voice ducks music.
let audio=null,master=null,mix=null,timer=null,step=0,next=0,starting=false,ducked=false,noiseBuffer=null;
const music=$('mxMusic'),tempo=104,interval=60/tempo/4;
const chordMidi=[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,65]];
const roots=[36,33,41,43],melody=[76,79,81,79,74,76,72,74,76,79,84,81,79,76,74,72];
const hz=m=>440*Math.pow(2,(m-69)/12);
function gainValue(){return .22;}
function updateMix(){if(audio&&mix)mix.gain.setTargetAtTime(ducked?.22:1,audio.currentTime,.12);}
document.addEventListener('modia:speaking',e=>{ducked=!!e.detail;updateMix();});
function stopMusic(){clearInterval(timer);timer=null;const old=audio;audio=null;master=null;mix=null;noiseBuffer=null;if(old)old.close().catch(()=>{});music.setAttribute('aria-pressed','true');music.textContent='♪';music.setAttribute('aria-label','Activar audio');music.title='Activar audio';music.classList.remove('mx-playing');}
function note(freq,t,d,amp,type='sine',cut=2400,attack=.008){const o=audio.createOscillator(),g=audio.createGain(),f=audio.createBiquadFilter();o.type=type;o.frequency.value=freq;f.type='lowpass';f.frequency.value=cut;o.connect(f);f.connect(g);g.connect(mix);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(amp,t+attack);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.start(t);o.stop(t+d+.025);}
function kick(t){const o=audio.createOscillator(),g=audio.createGain();o.frequency.setValueAtTime(105,t);o.frequency.exponentialRampToValueAtTime(47,t+.105);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.19,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+.19);o.connect(g);g.connect(mix);o.start(t);o.stop(t+.2);}
function percussion(t,clap=false){const n=audio.createBufferSource(),f=audio.createBiquadFilter(),g=audio.createGain();n.buffer=noiseBuffer;f.type=clap?'bandpass':'highpass';f.frequency.value=clap?1700:7200;f.Q.value=clap?.8:.4;n.connect(f);f.connect(g);g.connect(mix);g.gain.setValueAtTime(clap?.052:.024,t);g.gain.exponentialRampToValueAtTime(.0001,t+(clap?.105:.045));n.start(t);n.stop(t+(clap?.12:.06));}
function groove(i,t){const pos=i%16,bar=Math.floor(i/16)%4,c=chordMidi[bar];if(pos%4===0)kick(t);if(pos===4||pos===12)percussion(t,true);if(pos%4===2)percussion(t);if([0,3,6,8,10,14].includes(pos))note(hz(roots[bar]+(pos===14?12:0)),t,.19,.10,'triangle',560);if([2,7,10,15].includes(pos))for(const m of c)note(hz(m+12),t,.25,.022,'triangle',2300);if([0,4,7,10,12,15].includes(pos)){const m=melody[(bar*4+Math.floor(pos/4))%melody.length];note(hz(m),t,.28,.044,'sine',3600);note(hz(m+12),t,.15,.009,'sine',5000);}}
function schedule(){if(!audio||audio.state!=='running')return;if(next<audio.currentTime-.1)next=audio.currentTime+.035;while(next<audio.currentTime+.13){groove(step++,next);next+=interval;}}
async function startMusic(){if(starting||audio)return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC){showToast('Audio no disponible');return;}starting=true;try{audio=new AC();master=audio.createGain();mix=audio.createGain();master.gain.value=gainValue();mix.gain.value=ducked?.22:1;mix.connect(master);const limiter=audio.createDynamicsCompressor();master.connect(limiter);limiter.connect(audio.destination);noiseBuffer=audio.createBuffer(1,Math.ceil(audio.sampleRate*.15),audio.sampleRate);const samples=noiseBuffer.getChannelData(0);for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;await audio.resume();if(!audio)return;step=0;next=audio.currentTime+.04;schedule();timer=setInterval(schedule,30);music.setAttribute('aria-pressed','false');music.textContent='♫';music.setAttribute('aria-label','Silenciar audio');music.title='Silenciar audio';music.classList.add('mx-playing');}catch{stopMusic();showToast('No se pudo activar el audio');}finally{starting=false;}}
let audioMuted=false;
function syncAudioMute(){document.dispatchEvent(new CustomEvent('modia:mute',{detail:audioMuted}));}
music.onclick=()=>{audioMuted=!audioMuted;if(audioMuted){voiceOn=false;stopVoice();syncVoice();stopMusic();}else{voiceOn=true;unlocked=true;syncVoice();startMusic();if(!lastSpoken)speak(greeting,true);}syncAudioMute();};
document.addEventListener('modia:entrance',()=>{if(!audioMuted)startMusic();});
let lastAccent=0;document.addEventListener('modia:garmentpicked',()=>{if(!audio||audio.state!=='running'||ducked||audio.currentTime-lastAccent<.2)return;lastAccent=audio.currentTime;note(hz(84),lastAccent+.02,.15,.018,'sine');note(hz(88),lastAccent+.095,.2,.012,'sine');});
window.addEventListener('pagehide',()=>{stopMusic();stopVoice();});
let current=null;const compareButton=$('mxCompare');document.addEventListener('modia:reset',()=>{current=null;compareButton.disabled=true;if(dialog.open&&$('mxDialogTitle').textContent==='Antes / después')dialog.close();});
document.addEventListener('modia:lookready',()=>{current={before:photoPreview.src,after:viewerImage.src};compareButton.disabled=false;mascot?.classList.add('mx-celebrate');setTimeout(()=>mascot?.classList.remove('mx-celebrate'),1400);});
compareButton.onclick=()=>{if(!current)return;open('Antes / después');const panel=el('div',undefined,'mx-compare'),before=image(current.before,'Fotografía original'),after=image(current.after,'Resultado IA'),line=el('div',undefined,'mx-compare-line'),range=el('input');range.type='range';range.min=0;range.max=100;range.value=50;range.className='mx-compare-range';range.setAttribute('aria-label','Comparar original y resultado IA');function move(){after.style.clipPath=`inset(0 0 0 ${range.value}%)`;line.style.left=range.value+'%';}range.oninput=move;panel.append(before,after,line);body.append(panel,range,el('p','Izquierda: foto original · Derecha: resultado IA. Desliza para comparar.'));let dragging=false;function pointer(e){const r=panel.getBoundingClientRect();range.value=Math.round(Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*100);move();}panel.style.touchAction='none';panel.addEventListener('pointerdown',e=>{dragging=true;panel.setPointerCapture(e.pointerId);pointer(e)});panel.addEventListener('pointermove',e=>{if(dragging)pointer(e)});for(const type of ['pointerup','pointercancel'])panel.addEventListener(type,()=>dragging=false);move();};
})();

/* Atelier editorial: colección dentro del probador, selección sincronizada y efectos. */
(()=>{
 'use strict';
 const $=id=>document.getElementById(id), grid=$('atelierGrid'), filters=$('atelierFilters'), search=$('atelierSearch');
 let category='Todos';
 // Perchero automático: movimiento continuo, control de dirección y velocidad por cursor.
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let inside=false, ratio=.5, held=false, speed=0, direction=1, position=0, previous=0, manualUntil=0, visibleRack=false;
 const rackMax=()=>Math.max(0,grid.scrollWidth-grid.clientWidth);
 function resetRack(){grid.scrollLeft=0;position=0;speed=0;direction=1;previous=0;}
 const hold=()=>{manualUntil=performance.now()+1600;position=grid.scrollLeft;speed=0;};
 grid.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=grid.getBoundingClientRect();inside=true;ratio=Math.min(1,Math.max(0,(e.clientX-r.left)/Math.max(1,r.width)));},{passive:true});
 grid.addEventListener('pointerleave',()=>{inside=false;ratio=.5;});
 grid.addEventListener('pointerdown',()=>{held=true;hold();},{passive:true});
 for(const type of ['pointerup','pointercancel'])window.addEventListener(type,()=>{if(held){held=false;hold();}},{passive:true});
 grid.addEventListener('wheel',hold,{passive:true});grid.addEventListener('keydown',hold);
 grid.addEventListener('scroll',()=>{if(held||performance.now()<manualUntil||reduced.matches)position=grid.scrollLeft;},{passive:true});
 new IntersectionObserver(entries=>{visibleRack=entries[0].isIntersecting;position=grid.scrollLeft;speed=0;},{threshold:.15}).observe(grid);
 function rackFrame(now){
   requestAnimationFrame(rackFrame);
   const dt=previous?Math.min(.05,(now-previous)/1000):0;previous=now;
   const max=rackMax();
   const paused=!visibleRack||document.hidden||reduced.matches||document.body.classList.contains('fx-off')||held||now<manualUntil||!!document.querySelector('dialog[open]')||grid.matches(':focus-within')&&!!grid.querySelector(':focus-visible')||!!grid.querySelector('.atelier-zoom:hover,.atelier-tag:hover');
   if(paused||max<=1){position=grid.scrollLeft;speed=0;return;}
   if(Math.abs(grid.scrollLeft-position)>2)position=grid.scrollLeft;
   const target=inside?(ratio<.43?-220*(.43-ratio)/.43:ratio>.57?220*(ratio-.57)/.43:0):direction*34;
   speed+=(target-speed)*Math.min(1,dt*7);
   position=Math.max(0,Math.min(max,position+speed*dt));
   if(position>=max-.5&&speed>0){direction=-1;speed=0;}
   if(position<=.5&&speed<0){direction=1;speed=0;}
   grid.scrollLeft=position;
 }
 requestAnimationFrame(rackFrame);

 const categories=['Todos','Vestidos','Tops','Abrigos','Pantalones','Faldas','Propuestas'];
 const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 function make(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
 function sync(){
  const g=selectedGarment;
  const thumb=$('fxSelectedThumb');if(thumb){thumb.hidden=!g;if(g&&thumb.getAttribute("src")!==g.image)thumb.src=g.image;else if(!g)thumb.removeAttribute("src");}
  $('atelierSelectedName').textContent=g?g.name:'Todavía no elegiste una prenda';
  $('atelierSelectedPrice').textContent=g?g.price+' · Lista para probar':'Toca una prenda para probarla.';
  $('atelierSelected').classList.toggle('is-selected',!!g);
  $('atelierClear').classList.toggle('hidden',!g);
  grid.querySelectorAll('.atelier-pick').forEach(b=>{const active=b.dataset.id===g?.id;b.setAttribute('aria-pressed',String(active));b.closest('.atelier-tile').classList.toggle('is-selected',active);});
 }
 function render(){
  const q=normalize(search.value.trim());const visible=garments.filter(g=>(category==='Todos'||g.category===category)&&normalize(g.name+' '+g.category).includes(q));
  $('atelierCount').textContent=visible.length+' '+(visible.length===1?'prenda':'prendas');
  grid.replaceChildren();resetRack();
  if(!visible.length)grid.append(make('p','No encontramos prendas. Prueba otra búsqueda.','atelier-empty'));
  for(const g of visible){
   const card=make('div',undefined,'atelier-tile atelier-rack-card');
   const zoom=make('button','⌕  Ampliar','atelier-zoom');
   zoom.type='button';
   zoom.setAttribute('aria-label','Ampliar '+g.name);
   zoom.onclick=e=>{e.stopPropagation();openGarmentLightbox(g,g.image);};
   const b=make('button',undefined,'atelier-pick');
   b.type='button';
   b.dataset.id=g.id;
   b.setAttribute('aria-label','Seleccionar '+g.name);
   const art=make('span',undefined,'atelier-art'), img=make('img');
   img.src=g.image;img.alt='';img.loading='lazy';
   art.append(img,make('span','✓','atelier-check'));
   b.append(art,make('strong',g.name),make('small',g.price));
   b.onclick=()=>{selectCatalogItem(g);if(selectedGarment){card.classList.remove('atelier-pop');void card.offsetWidth;card.classList.add('atelier-pop');}sync();};
   const label=make('button','◇ Etiqueta ↗','atelier-tag');
   label.type='button';
   label.setAttribute('aria-label','Ver etiqueta de '+g.name);
   label.onclick=e=>{e.stopPropagation();openGarmentLightbox(g,g.image);};
   card.append(zoom,b,label);
   grid.append(card);
  }
  sync();
 }
 for(const c of categories){const b=make('button',c==='Todos'?'Todas':c);b.type='button';b.setAttribute('aria-pressed',String(c===category));b.onclick=()=>{category=c;filters.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));grid.scrollTop=0;render();};filters.append(b);}
 search.addEventListener('input',()=>{grid.scrollTop=0;render();});$('atelierClear').onclick=()=>$('removeCustomGarment').click();
 window.modiaAtelierRender=render;window.modiaAtelierSync=sync;render();
 const stage=$('viewerStage');document.addEventListener('modia:generating',()=>{stage.classList.add('atelier-generating');stage.setAttribute('aria-busy','true');});
 document.addEventListener('modia:finished',()=>{stage.classList.remove('atelier-generating');stage.removeAttribute('aria-busy');});
 document.addEventListener('modia:reset',()=>{stage.classList.remove('atelier-revealed');});
 document.addEventListener('modia:lookready',()=>{stage.classList.remove('atelier-generating');stage.classList.add('atelier-revealed');});
 // Las tarjetas del showroom responden a la luz del cursor, sin mover el contenido.
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){for(const card of document.querySelectorAll('.mx-room-spot')){card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();card.style.setProperty('--atelier-x',((e.clientX-r.left)/r.width*100)+'%');card.style.setProperty('--atelier-y',((e.clientY-r.top)/r.height*100)+'%');});}}
})();
