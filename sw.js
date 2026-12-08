// The scope is part of the cache name because multiple Pages projects may share one origin.
const ROOT = self.registration.scope;
const CACHE = 'dom-games-underground-v9-' + new URL(ROOT).pathname;
const UG = 'dom-after-dark/assets/underground/';
const MIRROR = UG + 'three-r160/';
const CDN = 'https://cdn.jsdelivr.net/npm/three@0.160.0/';
const threeFiles = [
  'build/three.module.js', 'examples/jsm/environments/RoomEnvironment.js', 'examples/jsm/loaders/GLTFLoader.js',
  ...['EffectComposer','MaskPass','OutputPass','Pass','RenderPass','ShaderPass','UnrealBloomPass'].map(n=>'examples/jsm/postprocessing/'+n+'.js'),
  ...['CopyShader','LuminosityHighPassShader','OutputShader'].map(n=>'examples/jsm/shaders/'+n+'.js'),
  'examples/jsm/utils/BufferGeometryUtils.js'
];
const threeSet = new Set(threeFiles);
const gameFiles = ['main.js','controls.js','sim.js','save.js','audio.js','cars.js','world.js','world-road.js',
  'world-art.js','world-weather.js','game.css','fonts/barlow-condensed-extrabold.ttf','fonts/OFL.txt','CREDITS.md','model-credits.json'];
const required = ['./','index.html','manifest.webmanifest','dom-after-dark/dom-after-dark.html','dom-after-dark/dom-underground.html',
  'dom-after-dark/assets/after-dark.css','dom-after-dark/assets/common.js','dom-after-dark/assets/racing-keyart.jpg',
  ...gameFiles.map(n=>UG+n), MIRROR+'LICENSE', ...threeFiles.map(n=>MIRROR+n)];
// The legacy integrated cache list is retained. Some deployments omit the stand-alone games.
const optional = ['street-legends.html','fight.html','faces.js','footsprites.js',
  'icon-192.png','icon-512.png','apple-touch-icon.png',
  ...['casino-royale','midnight-escape','crime-files','great-heist','highway-pursuit'].map(n=>'dom-after-dark/'+n+'.html'),
  ...['casino','horror','crime','heist','highway'].map(n=>'dom-after-dark/assets/'+n+'-keyart.jpg'),
  ...['coupe','hatch','muscle','supercar'].map(n=>'dom-after-dark/assets/models/cars/'+n+'.glb')];
const url = path=>new URL(path,ROOT).href;
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    // A partial deployment must not evict a working older worker.
    await cache.addAll(required.map(p=>new Request(url(p),{cache:'reload'})));
    await Promise.all(optional.map(p=>cache.add(new Request(url(p),{cache:'reload'})).catch(()=>{})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    const known=(await caches.keys()).filter(name=>/^dom-games-v\d+$/.test(name)||(/^dom-games-underground-v\d+-/.test(name)&&name.endsWith('-'+new URL(ROOT).pathname)&&name!==CACHE));
    for(const name of known) {
      const previous=await caches.open(name), entries=await previous.keys();
      for(const request of entries) {
        if(!request.url.startsWith(ROOT)) continue;
        if(!(await cache.match(request))) {const old=await previous.match(request);if(old) await cache.put(request,old);}
      }
      if(entries.every(r=>r.url.startsWith(ROOT))) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
async function runtimeModule(request,path) {
  const cache=await caches.open(CACHE);
  const saved=await cache.match(request);
  if(saved) return saved;
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),1600);
  let response;
  try {
    const remote=await fetch(request,{signal:controller.signal});
    if(remote.ok && /javascript/.test(remote.headers.get('content-type')||'')) response=remote;
  } catch{} finally {clearTimeout(timeout);}
  if(!response) {
    const local=await cache.match(url(MIRROR+path));
    if(!local) return Response.error();
    // Synthetic URL inherits the requested CDN path, preserving relative addon imports.
    response=new Response(local.body,{headers:{'Content-Type':'text/javascript','Access-Control-Allow-Origin':'*'}});
  }
  await cache.put(request,response.clone());return response;
}
self.addEventListener('fetch',event=>{
  const {request}=event;
  if(request.method!=='GET'||request.headers.has('range')) return;
  if(request.url.startsWith(CDN)) {
    const path=request.url.slice(CDN.length);
    if(threeSet.has(path)) event.respondWith(runtimeModule(request,path));
    return;
  }
  if(!request.url.startsWith(ROOT)) return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    try {
      const response=await fetch(request);
      if(response.status>=500) {const fallback=await cache.match(request,{ignoreSearch:true});if(fallback) return fallback;}
      if(response.ok) await cache.put(request,response.clone());
      return response;
    } catch {
      const hit=await cache.match(request,{ignoreSearch:true});
      if(hit) return hit;
      if(request.mode==='navigate') return (await cache.match(url('index.html')))||Response.error();
      return Response.error();
    }
  })());
});
