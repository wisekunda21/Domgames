// The scope is part of the cache name because multiple Pages projects may share one origin.
const ROOT = self.registration.scope;
const CACHE = 'dom-games-underground-v26-' + new URL(ROOT).pathname;
// All After Dark files sit in two flat folders: dom-after-dark/ and dom-after-dark/assets/.
const AD = 'dom-after-dark/';
const AS = AD + 'assets/';
const assetFiles = ['after-dark.css','common.js','game.css','main.js','controls.js','sim.js','save.js','audio.js','cars.js',
  'world.js','world-road.js','world-art.js','world-weather.js','three.module.js','RoomEnvironment.js','GLTFLoader.js',
  'EffectComposer.js','MaskPass.js','OutputPass.js','Pass.js','RenderPass.js','ShaderPass.js','UnrealBloomPass.js',
  'CopyShader.js','LuminosityHighPassShader.js','OutputShader.js','BufferGeometryUtils.js',
  'barlow-condensed-extrabold.ttf','racing-keyart.jpg'];
const required = ['./','index.html','manifest.webmanifest','music-player.js','assets/music/tracks.json',AD+'dom-after-dark.html',AD+'dom-underground.html',...assetFiles.map(n=>AS+n)];
const optional = [
  'lusaka-hustle.html','assets/lusaka/lusaka.ios15.js','assets/lusaka/hustle.css','assets/lusaka/city-cover.jpg','assets/lusaka/fonts/barlow-condensed-extrabold.ttf','assets/lusaka/people/wisdom.glb','assets/lusaka/people/resident-clerk.glb','assets/lusaka/people/resident-f.glb','assets/lusaka/people/resident-f2.glb','assets/lusaka/people/resident-m.glb','assets/lusaka/people/resident-work.glb',
  'street-legends.html','fight.html','faces.js','footsprites.js','icon-192.png','icon-512.png','apple-touch-icon.png',
  ...['coupe','hatch','muscle','supercar'].map(n=>AS+n+'.glb'),
  AS+'CREDITS.md',AS+'model-credits.json',AS+'font-OFL.txt',AS+'three-LICENSE.txt'];
// Street Legends arena sprites and lobby faces (optional, so a missing file never blocks install).
const FS=['zara','wisdom','k_mapalo','k_rejoice','tendai','bako','obinna','sefu','kamau','chisomo','amari','adaeze','nia','zanele','sade','naledi','eshe','luyando','ife','zola','nkiru'];
const FP=['idle','punch','kick','block','hit_reaction','knocked_out','walk_a','walk_b','jump','crouch'];
const FN=['wisdom','kmapalo','krejoice','tendai','bako','obinna','sefu','kamau','chisomo','amari','adaeze','nia','zanele','sade','naledi','eshe','luyando','ife','zola','nkiru','zara'];
optional.push(...FS.flatMap(s=>FP.map(p=>'assets/fight/'+s+'/'+p+'.webp')),...FN.map(n=>'faces/'+n+'.png'),...Array.from({length:20},(_,i)=>'faces/generated/career_'+String(i+1).padStart(2,'0')+'.png'));
// Lusaka Hustle update and Relicbound. 3D models are cached the first time they load.
optional.push('assets/copperline/actors.js','assets/lusaka/audio.js','assets/lusaka/characters.js','assets/lusaka/fx.js','assets/lusaka/input.js','assets/lusaka/main.js','assets/lusaka/population.js','assets/lusaka/save.js','assets/lusaka/traffic.js','assets/lusaka/vehicles.js','assets/lusaka/world-data.js','assets/lusaka/world.js','relicbound/characters.js','relicbound/sfx.js','relicbound/index.html','relicbound/cover.svg');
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
    const names=await caches.keys();
    for(const name of names) {
      if(name===CACHE) continue;
      if(/^dom-games-v\d+$/.test(name)||(/^dom-games-underground-v\d+-/.test(name)&&name.endsWith('-'+new URL(ROOT).pathname))) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const {request}=event;
  if(request.method!=='GET'||request.headers.has('range')) return;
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
