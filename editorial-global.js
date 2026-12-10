/* La asesora conserva voz y herramientas, pero no tapa el contenido al entrar. */
(()=>{
 const mascot=document.querySelector('.vst-mascot-sidecard');
 if(!mascot)return;
 const b=document.createElement('button');b.type='button';b.className='maison-assistant-toggle';
 mascot.id=mascot.id||'maisonAssistant';b.setAttribute('aria-controls',mascot.id);
 function setExpanded(open){document.body.classList.toggle('maison-assistant-collapsed',!open);b.setAttribute('aria-expanded',String(open));b.textContent=open?'Cerrar asesora ×':'✧ Asesora de estilo';mascot.inert=!open;}
 document.body.appendChild(b);setExpanded(false);
 b.addEventListener('click',()=>setExpanded(b.getAttribute('aria-expanded')!=='true'));
})();
