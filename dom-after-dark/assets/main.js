import { UndergroundWorld } from './world.js';
import { DriveControls } from './controls.js';
import { CARS, EVENTS, dailyEvent, createRace, stepRace, stepEnding, standings } from './sim.js';
import { loadSave, writeSave, buyUpgrade, upgradeCost, UPGRADE_LIMIT, settleRace } from './save.js';
import { RaceAudio } from './audio.js';

const $=id=>document.getElementById(id);
const seconds=t=>Math.floor(t/60)+':'+(t%60).toFixed(1).padStart(4,'0');
const km=d=>(d/1000).toFixed(2)+' km';
const paints=[['Oxblood','#903426'],['Pewter','#797c7d'],['Midnight','#293745'],['Bronze','#876c49'],['Porcelain','#c4beb0'],['Graphite','#343539']];
const upgradeNames={engine:'Engine',tyres:'Tyres',nitro:'Nitro',weight:'Weight reduction'};
const button=(action,label,style='plain')=>'<button class="'+style+'" data-action="'+action+'">'+label+'</button>';
const field=(label,value)=>'<div class="statline"><span>'+label+'</span><strong>'+value+'</strong></div>';
const choice=(action,title,detail,value,selected=false,locked=false)=>'<button class="choice" data-action="'+action+'" aria-pressed="'+selected+'" '+(locked?'disabled':'')+'><span><strong>'+title+'</strong><small>'+detail+'</small></span><em>'+value+'</em></button>';
const chip=(action,label,active)=>'<button class="chip" data-action="'+action+'" aria-pressed="'+active+'">'+label+'</button>';
const label=text=>'<span class="panel-label">'+text+'</span>';
const unlockText=n=>'Win '+n+' career '+(n===1?'event':'events');
const ranks=['Rookie','Street runner','Night driver','Crew ace','Underground legend'];
const place=n=>n+(n===1?'st':n===2?'nd':n===3?'rd':'th');
const stat=(name,v)=>'<div class="stat"><span>'+name+'</span><i><b style="width:'+Math.round(Math.max(.08,Math.min(1,v))*100)+'%"></b></i></div>';

export function boot() {
  const save=loadSave(), audio=new RaceAudio(), motion=matchMedia('(prefers-reduced-motion: reduce)');
  let event=EVENTS[Math.min(save.cleared.length,EVENTS.length-1)];
  let mode='title', panel='', preview=save.selectedCar, sim=null, result=null, controls;
  let raf=0, last=0, debt=0, disposed=false, hudTime=0, camera=save.settings.camera, redraw=true;
  let history=[], highlight=[], replay=[], replayAt=0, replayReturn='pause', lastSample=0, seenMiss=0, ending=0, lastBeat=null;
  const modal=$('panel');
  const world=new UndergroundWorld($('viewport'),{quality:save.settings.graphics.toLowerCase(),reducedMotion:motion.matches});
  audio.setEnabled(save.settings.sound);
  const setMode=s=>{mode=s;redraw=true;document.body.dataset.mode=s;$('front').hidden=s!=='title';$('race-hud').hidden=s==='title'||s==='result';};
  const money=n=>n.toLocaleString('en-US')+' CR';
  function store() {
    const ok=writeSave(save);
    if(!ok) $('boot-status').textContent='Local saving is unavailable in this browser. This session is playable.';
    return ok;
  }
  function renderTitle() {
    const car=CARS.find(c=>c.id===save.selectedCar);
    $('wallet').textContent=save.credits.toLocaleString('en-US');$('car-name').textContent=car.name;
    $('event-name').textContent=event.name;$('best-time').textContent=save.bests[event.id]?seconds(save.bests[event.id]):'Set a time';
    $('brief').textContent=event.description+' '+km(event.distance)+' · '+event.district+'.';
    $('rank-badge').textContent='Rank · '+ranks[Math.min(ranks.length-1,save.cleared.length)];
  }
  function home() {
    if(modal.open) modal.close(); panel=''; sim=null; history=[];highlight=[];replay=[];
    controls?.reset();audio.pause();preview=save.selectedCar;setMode('title');
    world.setGarage(preview,save.paint);renderTitle();debt=0;
  }
  function openPanel(name,title,html,restoreFocus=false) {
    const oldFocus=restoreFocus?document.activeElement?.dataset?.action:null;
    panel=name;$('panel-title').textContent=title;$('panel-body').innerHTML=html;$('feedback').textContent='';
    $('close-panel').hidden=name==='result';
    if(!modal.open) modal.showModal();
    if(oldFocus) [...$('panel-body').querySelectorAll('[data-action]')].find(b=>b.dataset.action===oldFocus)?.focus();
  }
  function closePanel() {
    if(panel==='result') {home();return;}
    if(['settings','controls','credits'].includes(panel)) {
      if(panel!=='settings') {openSettings();return;}
      if(mode==='pause'){pausePanel();return;}
    }
    if(panel==='pause'){resume();return;}
    if(panel==='garage'&&preview!==save.selectedCar) world.setGarage(save.selectedCar,save.paint);
    panel='';modal.close();
  }
  function openEvents() {
    const daily=dailyEvent();
    const rows=[...EVENTS,daily].map(e=>{
      const locked=e.unlock>save.cleared.length;
      const desc=km(e.distance)+' · '+(e.date?e.date+' UTC':e.district);
      return choice('event/'+e.id,e.name,desc,locked?unlockText(e.unlock):save.cleared.includes(e.id)?'Cleared':money(e.reward),e.id===event.id,locked);
    });
    openPanel('events','Race events',label('Career · '+save.cleared.length+' / '+EVENTS.length+' cleared')+rows.slice(0,-1).join('')+label('Daily challenge')+rows.at(-1));
  }
  function garage(restore=false) {
    const car=CARS.find(c=>c.id===preview), locked=car.unlock>save.cleared.length;
    const selector=CARS.map(c=>chip('preview/'+c.id,c.name,c.id===preview)).join('');
    const colors=paints.map(([name,hex])=>'<button class="swatch" style="background:'+hex+'" aria-label="'+name+' paint" title="'+name+'" data-action="paint/'+hex+'" aria-pressed="'+(hex===save.paint)+'"></button>').join('');
    const use=locked?'<p>'+unlockText(car.unlock)+' to drive this car.</p>':preview===save.selectedCar?'<p>Selected for the next race.</p>':button('select','Select vehicle');
    const upgrades=Object.entries(upgradeNames).map(([key,name])=>{
      const level=save.upgrades[key],cost=upgradeCost(save,key);
      return choice('upgrade/'+key,name,'Level '+level+' / '+UPGRADE_LIMIT,Number.isFinite(cost)?money(cost):'Max',false,!Number.isFinite(cost)||cost>save.credits);
    }).join('');
    openPanel('garage',car.name,label('Vehicle selection')+'<div class="choices">'+selector+'</div><p>'+car.description+' · '+car.topSpeed+' km/h stock · '+car.mass.toLocaleString('en-US')+' kg</p>'+use+label('Body finish')+'<div class="choices">'+colors+'</div>'+label('Workshop · '+money(save.credits))+upgrades,restore);
  }
  function openBriefing(restore=false) {
    if(event.date) event=dailyEvent();
    const car=CARS.find(c=>c.id===preview)||CARS[0], touch=document.body.classList.contains('touch');
    const routes=[...EVENTS,dailyEvent()].map(e=>{const locked=e.unlock>save.cleared.length;
      return '<button class="chip" data-action="bevent/'+e.id+'" aria-pressed="'+(e.id===event.id)+'" '+(locked?'disabled':'')+'>'+e.name+(locked?' (locked)':'')+'</button>';}).join('');
    const rides=CARS.map(c=>'<button class="chip car" data-action="bcar/'+c.id+'" aria-pressed="'+(c.id===preview)+'">'+c.name+'</button>').join('');
    const level=event.police||1, heat='●'.repeat(level)+'○'.repeat(3-level);
    const tips=touch?'Steer with the wheel. Hold GAS, tap NITRO to boost. Let go of the gas, then press it just before GO for a perfect launch.'
      :'W / S gas and brake, A / D steer, Shift nitro, Space drift. Tap the gas just before GO for a perfect launch.';
    openPanel('briefing','Race briefing',label('Route')+'<div class="choices">'+routes+'</div>'+
      '<p>'+event.description+' '+km(event.distance)+' · '+event.district+'. Rivals: VIPER, KOJO and NOVA.</p>'+
      '<p><strong>Police heat '+heat+'</strong> Patrols hunt every racer on this route. Hit a car and they come for you. If they box you in, the run is over.</p>'+
      label('Choose your car')+'<div class="choices">'+rides+'</div>'+
      '<p>'+car.name+' · '+car.tag+'. '+car.description+'.</p>'+
      stat('Top speed',(car.topSpeed-190)/60)+stat('Acceleration',(car.acceleration-6.8)/2.2)+stat('Grip',(car.grip-65)/35)+stat('Light weight',(1800-car.mass)/700)+
      '<p>'+tips+'</p><div class="actions panel-foot">'+button('launch','Go to the grid','primary')+button('garage','Workshop')+'</div>',restore);
  }
  function openRecords() {
    const rows=[...EVENTS,dailyEvent()].map(e=>field(e.name,save.bests[e.id]?seconds(save.bests[e.id]):'No finish')).join('');
    openPanel('records','Personal bests',rows+(save.legacyBest?field('2D career · best distance',save.legacyBest+' m'):'')+'<p>Your fastest completed run supplies the ghost for that route. Daily runs use the UTC date.</p>');
  }
  function openSettings(restore=false) {
    const options=['Low','Medium','High'].map(q=>chip('quality/'+q,q,save.settings.graphics===q)).join('');
    openPanel('settings','Settings',label('Graphics')+'<div class="choices">'+options+'</div><p>Changes resolution, shadows, bloom and weather density.</p>'+
    choice('sound','Sound','Engine, weather and impacts',save.settings.sound?'On':'Off')+
    choice('ghost','Best-run ghost','Show your fastest run on the same route',save.settings.ghost?'On':'Off')+
    choice('view','Race camera','Starting viewpoint',save.settings.camera==='hood'?'Hood':'Chase')+
    choice('controls','Controls','Keyboard, standard gamepad and touch','View')+
    choice('credits','Credits','Game assets, software and licences','View'),restore);
  }
  function openControls() {
    const rows=[['Throttle / brake','W / S or ↑ / ↓'],['Steering','A / D or ← / →'],['Handbrake / nitro','Space / Shift'],['Camera / restart','C / R'],['Pause / resume','P or Esc']];
    openPanel('controls','Controls',label('Keyboard')+'<dl class="help-grid">'+rows.map(([a,b])=>'<dt>'+a+'</dt><dd>'+b+'</dd>').join('')+'</dl>'+
    label('Standard gamepad')+'<p>Left stick steers. RT accelerates, LT brakes. A is handbrake, RB is nitro, Y changes camera, Start pauses and View restarts. In menus use the D-pad, A to select and B to go back.</p>'+
    label('Touch')+'<p>Drag the wheel left or right. Hold the big Gas or Brake button with your other hand. Nitro and Drift sit above them. Landscape gives the road more room.</p>'+
    label('Police')+'<p>Police patrol every route and chase all racers. Hit any car and they come after you. Stay near them for too long and you are busted. Outrun them to earn bonus credits.</p>');
  }
  async function openCredits() {
    let extra='';
    try {
      const response=await fetch('./assets/model-credits.json');
      if(response.ok) {
        const items=await response.json(), escape=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
        extra=items.map(m=>{const url=new URL(m.url,location.href);return '<p>'+escape(m.title)+' · '+escape(m.author)+' · '+escape(m.license)+(url.protocol==='https:'?' · <a href="'+escape(url.href)+'" target="_blank" rel="noopener">Model source &#8599;&#65038;</a>':'')+'</p>';}).join('');
      }
    } catch{}
    if(panel!=='credits') return;
    openPanel('credits','Credits','<p>DOM Games · After Dark. Original fictional vehicles, procedural districts, weather and synthesized sound for DOM Underground.</p>'+extra+
    field('3D engine','three.js r160 · MIT')+field('Barlow Condensed','Jeremy Tribby · SIL OFL 1.1')+
    '<p>Virtual credits have no cash value. <a href="assets/CREDITS.md" target="_blank" rel="noopener">Full credits and licence files &#8599;&#65038;</a></p>');
  }
  function start() {
    if(event.date) event=dailyEvent();
    if(event.unlock>save.cleared.length) return;
    if(modal.open) modal.close();panel='';controls.reset();
    sim=createRace({carId:save.selectedCar,event,upgrades:save.upgrades,ghost:save.settings.ghost?save.ghosts[event.id]:null});
    history=[];highlight=[];replay=[];lastSample=-1;seenMiss=0;result=null;ending=0;lastBeat=null;
    $('banner').hidden=true;$('countdown').className='';$('countdown').textContent='';
    camera=save.settings.camera;debt=0;last=0;hudTime=0;
    world.setRace({seed:event.seed,carId:save.selectedCar,paint:save.paint,trackId:event.id});
    setMode('race');$('route-name').textContent=event.name;$('hud-credits').textContent=money(save.credits);
    audio.unlock();updateHud();$('start').blur();
  }
  function pausePanel(){
    openPanel('pause','Race paused',field(event.name,km(sim.distance)+' / '+km(event.distance))+'<div class="actions panel-foot">'+button('resume','Resume','primary')+button('restart','Restart')+'</div>'+
    (highlight.length?choice('clip','Near-miss replay','Watch your last close pass','Play'):'')+choice('settings','Settings','Graphics, sound and controls','Open')+choice('home','Return to garage','Leave this run','Exit'));
  }
  function pause() {
    if(mode!=='race') return;setMode('pause');controls.reset();debt=0;audio.pause();pausePanel();
  }
  function resume() {
    if(!sim || mode!=='pause') return;
    if(modal.open) modal.close();panel='';controls.reset();last=0;debt=0;setMode('race');audio.unlock();
  }
  function changeCamera(){if(mode==='race'){camera=camera==='chase'?'hood':'chase';save.settings.camera=camera;store();}}
  function resultsPanel(){
    const won=sim.status==='won',busted=sim.busted,crossed=sim.distance>=event.distance&&!busted&&sim.health>0;
    const title=won?'Winner':busted?'Busted':sim.health<=0?'Wrecked':crossed?'Finished '+place(sim.finalPosition||sim.position):'Too slow';
    const rows=standings(sim).map(r=>{
      const value=r.state==='finished'?seconds(r.time):r.state==='busted'?'Busted':r.you?'Did not finish':'+'+Math.max(0,r.eta-sim.elapsed).toFixed(1)+'s';
      return '<div class="table-row'+(r.you?' you':'')+(r.state==='busted'||(r.you&&r.state!=='finished')?' out':'')+'"><span>'+r.place+'. '+r.name+'</span><em>'+value+'</em></div>';
    }).join('');
    const bonuses=(result.heatBonus?field('Outran the law','+'+result.heatBonus+' CR'):'')+(result.bustBonus?field('Rivals busted by police','+'+result.bustBonus+' CR'):'');
    const data=label('Final order')+rows+label('Run')+field('Elapsed time',seconds(sim.elapsed))+field('Distance',km(sim.distance))+field('Near misses',sim.nearMisses)+field('Police heat',sim.heat+' / 3')+bonuses+field('Credits earned','+'+money(result.reward))+
      (result.newBest?'<p>New personal best. Your ghost is ready for the next run.</p>':'')+
      (result.saved===false?'<p>Browser storage is unavailable. The reward and time apply to this session.</p>':'');
    openPanel('result',title,'<p>'+sim.reason+'</p>'+data+'<div class="actions panel-foot">'+button('restart','Race again','primary')+button('home','Return to garage')+'</div>'+
      (history.length>2?choice('finishclip','Finish replay','Watch the closing seconds','Play'):''));
  }
  function beginEnding() {
    const crossed=sim.distance>=event.distance&&!sim.busted&&sim.health>0,won=sim.status==='won';
    let kind='lose',title='TOO SLOW',sub='A rival took the win';
    if(sim.busted){kind='busted';title='BUSTED';sub='The police have you boxed in';}
    else if(sim.health<=0){kind='wreck';title='WRECKED';sub='Your car is done for the night';}
    else if(won){kind='win';title='FINISH';sub='First place';}
    else if(crossed){title='FINISH';sub=place(sim.finalPosition||sim.position)+' place';}
    $('banner-title').textContent=title;$('banner-sub').textContent=sub;
    const banner=$('banner');banner.className=kind;banner.hidden=false;
    ending=0;controls.reset();setMode('ending');sim.camera=motion.matches?'chase':'replay';
    audio.pause();audio.stinger(kind==='win'?'win':kind==='busted'?'busted':'lose');
  }
  function finish() {
    $('banner').hidden=true;result=settleRace(save,sim);audio.pause();controls.reset();setMode('result');sim.camera=motion.matches?'chase':'replay';
    resultsPanel();
  }
  // Compact rolling snapshots allow a real replay without advancing or rewinding the live simulation.
  function record() {
    if(sim.elapsed-lastSample<.1) return;
    lastSample=sim.elapsed;
    const actors=list=>list.map(({id,carId,paint,x,distance,speed,yaw})=>({id,carId,paint,x,distance,speed,yaw}));
    const {elapsed,distance,x,speed,steer,drift,boost,impact,yaw,roll,pitch,carId,seed}=sim;
    history.push({elapsed,distance,x,speed,steer,drift,boost,impact,yaw,roll,pitch,carId,seed,rivals:actors(sim.rivals),traffic:actors(sim.traffic),police:actors(sim.police),ghostFrame:sim.ghostFrame?{...sim.ghostFrame}:null,camera:'replay'});
    if(history.length>30) history.shift();
    if(sim.nearMissSerial!==seenMiss){seenMiss=sim.nearMissSerial;highlight=history.slice();}
  }
  function playClip(frames) {
    if(frames.length<2) return;
    replay=frames.slice();replayReturn=mode;replayAt=0;last=0;panel='';modal.close();audio.pause();
    setMode('replay');$('race-hud').hidden=true;
  }
  function replayFrame(at) {
    const time=replay[0].elapsed+at;
    let index=1;
    while(index<replay.length && replay[index].elapsed<time) index++;
    if(index===replay.length) return null;
    const a=replay[index-1],b=replay[index],weight=(time-a.elapsed)/(b.elapsed-a.elapsed);
    const blend=(first,second,properties)=>{
      if(!first || !second) return first||second;
      const sample={...first};
      for(const k of properties) if(Number.isFinite(first[k])&&Number.isFinite(second[k])) sample[k]=first[k]+(second[k]-first[k])*weight;
      return sample;
    };
    const carFields=['distance','x','yaw','speed'];
    const sample=blend(a,b,[...carFields,'steer','roll','pitch','impact','drift','elapsed']);
    for(const field of ['rivals','traffic','police']) {
      const next=new Map((b[field]||[]).map(actor=>[actor.id,actor]));
      sample[field]=(a[field]||[]).map(actor=>blend(actor,next.get(actor.id),carFields));
    }
    sample.ghostFrame=blend(a.ghostFrame,b.ghostFrame,carFields);
    return sample;
  }
  function endClip() {
    if(replayReturn==='result'){setMode('result');resultsPanel();}
    else{setMode('pause');pausePanel();}
  }
  function showCount(text) {
    const el=$('countdown');el.textContent=text;el.className='';void el.offsetWidth;el.className='show'+(text==='GO'?' go':'');
  }
  function updateHud(){
    $('speed').textContent=Math.round(sim.speed*3.6);$('position').textContent=sim.position+' / '+(sim.rivals.length+1);
    $('gear').textContent=sim.gear;$('meters').textContent=km(sim.distance)+' / '+km(event.distance);
    $('timer').textContent=seconds(sim.elapsed);$('progress').style.transform='scaleX('+Math.min(1,sim.distance/event.distance)+')';
    $('nitro-bar').style.transform='scaleX('+sim.nitro/100+')';$('body-bar').style.transform='scaleX('+sim.health/100+')';
    const note=$('race-notice');
    if(sim.notice.t>0){note.textContent=sim.notice.text;note.className=sim.notice.kind||'';}
    else{note.className='';note.textContent=sim.impact>.68?'Impact':sim.nearMiss>.45?'Near miss':sim.drift>.28?'Drifting':'';}
    const pips=$('heat-pips').children;for(let i=0;i<pips.length;i++) pips[i].classList.toggle('on',i<sim.heat);
    const units=sim.police.length;
    $('cops').textContent=sim.copBehind!==null?'Police '+Math.round(sim.copBehind)+' m behind':units?units+(units===1?' police unit':' police units')+' out there':'';
    $('bust').hidden=sim.bust<=.02;$('bust-bar').style.transform='scaleX('+sim.bust+')';
  }
  function focusables(){
    return [...(modal.open?modal:document).querySelectorAll('button:not(:disabled),a[href]')].filter(e=>e.getClientRects().length && getComputedStyle(e).visibility!=='hidden');
  }
  controls=new DriveControls({isDriving:()=>mode==='race',pause,camera:changeCamera,restart:start,
    menuStart:()=>mode==='pause'?resume():mode==='title'&&!modal.open?$('start').click():null,
    back:()=>mode==='replay'?endClip():modal.open?closePanel():null,
    moveFocus:n=>{const f=focusables(),i=f.indexOf(document.activeElement);if(f.length) f[(i+n+f.length)%f.length].focus();},
    activate:()=>{const f=focusables();(f.includes(document.activeElement)?document.activeElement:modal.open?f[0]:$('start'))?.click();}});
  function runAction(action) {
    const [cmd,val]=action.split('/');
    if(cmd==='bevent'){event=[...EVENTS,dailyEvent()].find(e=>e.id===val&&e.unlock<=save.cleared.length)||event;renderTitle();openBriefing(true);}
    if(cmd==='bcar'){preview=val;save.selectedCar=val;store();world.setGarage(preview,save.paint);renderTitle();openBriefing(true);}
    if(cmd==='launch'){save.selectedCar=preview;store();start();}
    if(cmd==='garage'){preview=save.selectedCar;garage();}
    if(cmd==='event'){event=[...EVENTS,dailyEvent()].find(e=>e.id===val&&e.unlock<=save.cleared.length)||event;closePanel();renderTitle();}
    if(cmd==='preview'){preview=val;world.setGarage(preview,save.paint);garage(true);}
    if(cmd==='select'&&CARS.find(c=>c.id===preview)?.unlock<=save.cleared.length){save.selectedCar=preview;store();renderTitle();garage();}
    if(cmd==='paint'){save.paint=val;store();world.setGarage(preview,save.paint);garage(true);}
    if(cmd==='upgrade'&&buyUpgrade(save,val)){renderTitle();garage(true);$('feedback').textContent=upgradeNames[val]+' upgraded to level '+save.upgrades[val]+'.';}
    if(cmd==='quality'){redraw=true;save.settings.graphics=val;store();openSettings(true);requestAnimationFrame(()=>requestAnimationFrame(()=>{if(!disposed)world.setQuality(val.toLowerCase());}));}
    if(cmd==='sound'){save.settings.sound=!save.settings.sound;audio.setEnabled(save.settings.sound);if(save.settings.sound) audio.unlock();store();openSettings(true);}
    if(cmd==='ghost'){save.settings.ghost=!save.settings.ghost;if(sim&&!save.settings.ghost){sim.ghost=null;sim.ghostFrame=null;}else if(sim){sim.ghost=save.ghosts[event.id]||null;}store();openSettings(true);}
    if(cmd==='view'){save.settings.camera=save.settings.camera==='chase'?'hood':'chase';camera=save.settings.camera;store();openSettings(true);}
    if(cmd==='settings') openSettings();
    if(cmd==='controls') openControls();
    if(cmd==='credits'){openPanel('credits','Credits','');openCredits();}
    if(cmd==='home') home();
    if(cmd==='restart') start();
    if(cmd==='resume') resume();
    if(cmd==='clip') playClip(highlight);
    if(cmd==='finishclip') playClip(history);
  }
  $('panel-body').onclick=e=>{const el=e.target.closest('button[data-action]');if(el&&!el.disabled) runAction(el.dataset.action);};
  $('settings').onclick=()=>openSettings();$('events').onclick=openEvents;$('records').onclick=openRecords;
  $('garage').onclick=$('vehicle').onclick=()=>{preview=save.selectedCar;garage();};
  $('start').onclick=()=>{preview=save.selectedCar;openBriefing();};$('pause').onclick=pause;$('camera').onclick=changeCamera;
  $('close-panel').onclick=closePanel;
  modal.addEventListener('cancel',e=>{e.preventDefault();closePanel();});
  window.addEventListener('keydown',e=>{
    if(e.repeat) return;
    if(mode==='pause'&&panel==='pause'&&e.code==='KeyP'){e.preventDefault();e.stopImmediatePropagation();resume();}
    else if(mode==='pause'&&panel==='pause'&&e.code==='KeyR'){e.preventDefault();e.stopImmediatePropagation();start();}
    else if(mode==='replay'&&e.code==='Escape'){e.preventDefault();endClip();}
  },true);
  function frame(now) {
    if(disposed||document.hidden) return;
    // Low frame rates still advance in 1/60 s ticks. Bound stalls after OS suspension.
    const dt=last?Math.min(1.5,(now-last)/1000):0;last=now;
    const input=controls.sample();
    if(mode==='race'){
      sim.brake=input.brake;debt+=dt;
      while(debt>=1/60 && sim.status==='running'){stepRace(sim,input,1/60);record();debt-=1/60;}
      sim.camera=camera;
      if(sim.status!=='running') beginEnding();
      else {
        if(sim.countdown>0) {
          const n=Math.ceil(Math.min(3,sim.countdown));
          if(n!==lastBeat){lastBeat=n;showCount(String(n));audio.count(n);}
        } else if(lastBeat!==0) {lastBeat=0;showCount('GO');audio.count(0);}
        audio.update(sim);hudTime+=dt;if(hudTime>=.07){hudTime=0;updateHud();}
      }
    }
    if(mode==='ending'){
      ending+=dt;stepEnding(sim,dt*.75);hudTime+=dt;if(hudTime>=.07){hudTime=0;updateHud();}
      if(ending>3.8) finish();
    }
    if(mode==='replay'){
      replayAt+=dt*.8;
      const state=replayFrame(replayAt);
      if(!state) {endClip();world.render(0,sim);}
      else world.render(dt,state);
    } else if(mode==='title') world.render(dt,null);
    else if(mode==='race'||mode==='ending') world.render(dt,sim);
    else if(redraw) {world.render(0,sim);redraw=false;}
    raf=requestAnimationFrame(frame);
  }
  function visibility() {
    cancelAnimationFrame(raf);last=0;debt=0;controls.reset();
    if(document.hidden) {if(mode==='race') pause();audio.pause();}
    else if(!disposed) raf=requestAnimationFrame(frame);
  }
  document.addEventListener('visibilitychange',visibility);
  window.addEventListener('resize',()=>{redraw=true;});
  motion.addEventListener('change',()=>world.setReducedMotion(motion.matches));
  window.addEventListener('pagehide',()=>{
    disposed=true;cancelAnimationFrame(raf);controls.dispose();audio.dispose();world.dispose();
  },{once:true});
  window.addEventListener('pageshow',e=>{if(e.persisted&&disposed) location.reload();});
  if(navigator.maxTouchPoints||matchMedia('(pointer:coarse)').matches) document.body.classList.add('touch');
  for(const id of ['start','garage','events','vehicle','records']) $(id).disabled=false;
  home();store();raf=requestAnimationFrame(frame);
}
