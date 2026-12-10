import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {timingSafeEqual,createHash} from 'node:crypto';
const root=path.dirname(fileURLToPath(import.meta.url));
const port=Number(process.env.PORT||3000);
const key=process.env.FASHN_API_KEY?.trim();
const files={'/assets/marca/favicon.png':'assets/marca/favicon.png','/assets/marca/logo-transparente.png':'assets/marca/logo-transparente.png','/assets/marca/logo-fondo-blanco.png':'assets/marca/logo-fondo-blanco.png','/assets/marca/logo-original.png':'assets/marca/logo-original.png','/assets/maison/cardigan_lila.png':'assets/maison/cardigan_lila.png','/assets/maison/vestido_floral.png':'assets/maison/vestido_floral.png','/assets/maison/blazer_beige.png':'assets/maison/blazer_beige.png','/assets/maison/01_vestido_champagne.png':'assets/maison/01_vestido_champagne.png','/css/marca.css':'css/marca.css','/css/maison-visual.css':'css/maison-visual.css','/css/maison-refined.css':'css/maison-refined.css','/css/perspectives.css':'css/perspectives.css','/css/automatic-editorial.css':'css/automatic-editorial.css','/assets/ui/purple-texture-bg.png':'assets/ui/purple-texture-bg.png','/assets/ui/bienvenida-femenina.mp3':'assets/ui/bienvenida-femenina.mp3','/js/editorial-global.js':'js/editorial-global.js','/css/editorial-global.css':'css/editorial-global.css','/css/circle-editorial.css':'css/circle-editorial.css','/js/circle-editorial.js':'js/circle-editorial.js','/':'index.html','/index.html':'index.html','/css/styles.css':'css/styles.css','/js/script.js':'js/script.js','/js/experiencia.js':'js/experiencia.js','/css/experiencia.css':'css/experiencia.css','/css/atelier-effects.css':'css/atelier-effects.css','/js/atelier-effects.js':'js/atelier-effects.js'};
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.mp3':'audio/mpeg'};
const hosted=process.env.RENDER==='true'||process.env.PUBLIC_ORIGIN;
const password=process.env.MODIA_ACCESS_PASSWORD?.trim();
const publicOrigin=process.env.PUBLIC_ORIGIN || (process.env.RENDER_EXTERNAL_HOSTNAME ? 'https://'+process.env.RENDER_EXTERNAL_HOSTNAME : '');
if(hosted && (!password || password.length<12 || !publicOrigin || !key)) throw new Error('Configura FASHN_API_KEY, MODIA_ACCESS_PASSWORD (12 caracteres mínimo) y el origen público.');
const hash=s=>createHash('sha256').update(s).digest();
let busy=false, dailyCount=0, day='';
const dailyLimit=5;
function json(res,status,error){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify({error}));}
function validImage(v){if(typeof v!=='string')return false;if(/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v))return v.length<=12*1024*1024;try{const u=new URL(v);return u.protocol==='https:'&&['images.unsplash.com','images.pexels.com'].includes(u.hostname)&&!u.username&&!u.password;}catch{return false;}}
http.createServer(async(req,res)=>{
 const url=new URL(req.url,'http://localhost');
 if(req.method==='GET'&&url.pathname==='/health'){res.writeHead(200,{'Content-Type':'text/plain'});return res.end('OK');}
 if(hosted){
  const expected='Basic '+Buffer.from('modia:'+password).toString('base64');
  if(!timingSafeEqual(hash(req.headers.authorization||''),hash(expected))){res.writeHead(401,{'WWW-Authenticate':'Basic realm="ModIA privada", charset="UTF-8"','Cache-Control':'no-store'});return res.end('Acceso privado a ModIA');}
 }
 res.setHeader('Referrer-Policy','no-referrer');
 res.setHeader('Permissions-Policy','camera=(self), microphone=()');
 const staticFile=files[url.pathname] || (/^\/assets\/catalogo\/[a-zA-Z0-9_-]+\.png$/.test(url.pathname)?url.pathname.slice(1):null);
 if(req.method==='GET'&&staticFile){try{const bytes=await readFile(path.join(root,staticFile));res.writeHead(200,{'Content-Type':mime[path.extname(staticFile)],'X-Content-Type-Options':'nosniff'});res.end(bytes);}catch{return json(res,404,'Archivo no encontrado.');}return;}
 const isPerspective=url.pathname==='/api/perspective';
 if(req.method!=='POST'||(!isPerspective&&url.pathname!=='/api/try-on'))return json(res,404,'Ruta no encontrada.');
 if(!(hosted?[publicOrigin]:[`http://localhost:${port}`,`http://127.0.0.1:${port}`]).includes(req.headers.origin))return json(res,403,'Origen no autorizado.');
 if(!key)return json(res,503,'Falta configurar FASHN_API_KEY en el archivo .env. Consulta LEEME_IA.txt.');
 if(busy)return json(res,429,'Ya se está generando un look.');
 busy=true;
 try{
  let size=0;const chunks=[];for await(const c of req){size+=c.length;if(size>(isPerspective?34:32)*1024*1024){json(res,413,'Imágenes demasiado grandes.');return;}chunks.push(c);}
  let input;try{input=JSON.parse(Buffer.concat(chunks));}catch{return json(res,400,'Solicitud inválida.');}
  if(!input||typeof input!=='object')return json(res,400,'Solicitud inválida.');
  const anglePrompts={
    side:'Create a photorealistic full-body fashion photograph of the exact same real person shown in the source image, now in a strict 90-degree left side profile. Keep the same face, hair, skin tone, body proportions and overall styling. Preserve the garment exactly as worn in the source image: same colors, print, texture, cut, trim, fit, drape and small details. Show the clothing naturally on the body with realistic folds and fabric tension. Keep the subject centered, complete inside the frame, under clean professional lighting. No cartoon, no CGI, no illustration, no extra people, no text, no collage.',
    back:'Create a photorealistic full-body fashion photograph of the exact same real person shown in the source image, now fully turned away from the camera in a strict 180-degree back view. Keep the same hair, body proportions and overall styling. Preserve the garment exactly as worn in the source image: same colors, print, texture, cut, trim, fit, drape and small details, clearly showing the back of the outfit. Show the clothing naturally on the body with realistic folds and fabric tension. Keep the subject centered, complete inside the frame, under clean professional lighting. No cartoon, no CGI, no illustration, no extra people, no text, no collage.'
  };
  if(isPerspective){if(!['side','back'].includes(input.angle)||typeof input.image!=='string'||input.image.length>32*1024*1024||!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(input.image))return json(res,400,'Se necesita el resultado PNG original y una perspectiva válida.');}
  else if(!validImage(input.model_image)||!validImage(input.garment_image))return json(res,400,'Usa imágenes JPG, PNG o WEBP válidas de hasta 8 MB.');
  const category=['auto','tops','bottoms','one-pieces'].includes(input.category)?input.category:'auto';
  const headers={Authorization:`Bearer ${key}`,'Content-Type':'application/json'};
  if(hosted){const today=new Date().toISOString().slice(0,10);if(day!==today){day=today;dailyCount=0;}if(dailyCount>=dailyLimit)return json(res,429,'Límite de pruebas alcanzado.');dailyCount++;}
  const tryOnBody={model_name:'tryon-max',inputs:{model_image:input.model_image,product_image:input.garment_image,prompt:'Create a realistic HD fashion try-on photo. Preserve the person identity and pose. Keep the product faithful in color, print, texture, fit and drape. Output a polished, centered, studio-quality image suitable for a virtual fitting room.',resolution:'2k',generation_mode:'quality',num_images:1,output_format:'png',return_base64:true,seed:42}};
  const legacyTryOnBody={model_name:'tryon-v1.6',inputs:{model_image:input.model_image,garment_image:input.garment_image,category,mode:'quality',num_samples:1,output_format:'png',return_base64:true,moderation_level:'conservative',segmentation_free:true,seed:42}};
  const perspectiveBody={model_name:'edit',inputs:{image:input.image,prompt:anglePrompts[input.angle],generation_mode:'quality',resolution:'2k',num_images:1,output_format:'png',return_base64:true,seed:42}};
  let response=isPerspective
    ? await fetch('https://api.fashn.ai/v1/run',{method:'POST',headers,body:JSON.stringify(perspectiveBody),signal:AbortSignal.timeout(20000)})
    : await fetch('https://api.fashn.ai/v1/run',{method:'POST',headers,body:JSON.stringify(tryOnBody),signal:AbortSignal.timeout(20000)});
  if(!isPerspective && !response.ok && [400,404,422].includes(response.status)){
    response=await fetch('https://api.fashn.ai/v1/run',{method:'POST',headers,body:JSON.stringify(legacyTryOnBody),signal:AbortSignal.timeout(20000)});
  }
  if(!response.ok)return json(res,502,response.status===401||response.status===403?'Revisa tu clave API de FASHN.':response.status===402?'Revisa tus créditos en FASHN.':'FASHN rechazó la solicitud (HTTP '+response.status+').');
  const result=await response.json();
  if(typeof result.id!=='string'||result.error)return json(res,502,'FASHN no aceptó la solicitud. Revisa las imágenes y tus créditos.');
  const deadline=Date.now()+230000;let src;
  while(Date.now()<deadline){
    await new Promise(r=>setTimeout(r,2000));
    const check=await fetch('https://api.fashn.ai/v1/status/'+encodeURIComponent(result.id),{headers,signal:AbortSignal.timeout(15000)});
    if(!check.ok)return json(res,502,'No se pudo consultar el resultado en FASHN.');
    const state=await check.json();
    if(state.status==='completed'){src=state.output?.[0];break;}
    if(state.status==='failed'||state.error)return json(res,502,'FASHN no pudo generar el look. '+(state.error?.message||'Prueba con otras fotos.'));
  }
  if(typeof src!=='string')return json(res,504,'No llegó el resultado a tiempo. Revisa el historial de FASHN antes de repetir.');
  const m=src.match(/^data:image\/png;base64,([A-Za-z0-9+/=]+)$/);
  if(!m)return json(res,502,'FASHN no devolvió el PNG esperado.');
  const bytes=Buffer.from(m[1],'base64');
  if(bytes.length>20*1024*1024||!bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))return json(res,502,'Resultado PNG inválido.');
  res.writeHead(200,{'Content-Type':'image/png','Cache-Control':'no-store'});res.end(bytes);
 }catch(e){if(!res.headersSent)json(res,502,'No se pudo completar la generación. Verifica la conexión y vuelve a intentar.');}finally{busy=false;}
}).listen(port,hosted?'0.0.0.0':'127.0.0.1',()=>console.log(`ModIA: http://localhost:${port} | IA ${key?'configurada':'sin clave'}`));
