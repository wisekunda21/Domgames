// All distances are metres, speeds are m/s and fixed updates use seconds.
// x is measured right of centre. Forward is -Z in the renderer.
export const LANES = [-5.175, -1.725, 1.725, 5.175];
export const ROAD_EDGE = 7.3;
const WALL = ROAD_EDGE - 1.04;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const damp = (v, target, rate, dt) => v + (target - v) * (1 - Math.exp(-rate * dt));

export const CARS = [
  {id:'coupe', name:'Rook GT', tag:'All-rounder', description:'Balanced rear-drive coupé', unlock:0, topSpeed:209, acceleration:7.35, grip:84, mass:1450},
  {id:'hatch', name:'Kestrel RS', tag:'Corner king', description:'Agile short-wheelbase hatch', unlock:0, topSpeed:203, acceleration:7.8, grip:95, mass:1220},
  {id:'muscle', name:'Bastion V8', tag:'Brute force', description:'High-torque grand tourer', unlock:0, topSpeed:225, acceleration:8.1, grip:73, mass:1710},
  {id:'supercar', name:'Vesper R', tag:'Top speed', description:'Low-slung mid-engine exotic', unlock:0, topSpeed:243, acceleration:8.6, grip:91, mass:1340},
  // Extra cars to choose from. Each one uses the 3D body of the car named in its id.
  {id:'coupe-gts', name:'Rook GTS', tag:'Track day', description:'Tuned Rook with a faster top end', unlock:0, topSpeed:218, acceleration:7.7, grip:88, mass:1400},
  {id:'coupe-sleeper', name:'Rook Sleeper', tag:'Quick launch', description:'Plain looks, strong off the line', unlock:0, topSpeed:204, acceleration:8.4, grip:86, mass:1430},
  {id:'hatch-turbo', name:'Kestrel Turbo', tag:'Pocket rocket', description:'Turbo hatch, quick and nimble', unlock:0, topSpeed:214, acceleration:8.4, grip:92, mass:1260},
  {id:'hatch-rally', name:'Kestrel Rally', tag:'Grip king', description:'Rally setup, sticks to the road', unlock:0, topSpeed:196, acceleration:8.0, grip:99, mass:1180},
  {id:'muscle-blackout', name:'Bastion Blackout', tag:'Drag king', description:'Big power, fast in a straight line', unlock:0, topSpeed:233, acceleration:8.4, grip:76, mass:1690},
  {id:'muscle-tourer', name:'Bastion Tourer', tag:'Easy to drive', description:'Calmer V8 with better grip', unlock:0, topSpeed:214, acceleration:7.5, grip:82, mass:1800},
  {id:'supercar-gt3', name:'Vesper GT3', tag:'Fastest', description:'Highest top speed in the garage', unlock:0, topSpeed:252, acceleration:8.9, grip:92, mass:1360},
  {id:'supercar-lite', name:'Vesper Lite', tag:'Lightweight', description:'Stripped out, very quick to accelerate', unlock:0, topSpeed:238, acceleration:9.2, grip:95, mass:1250}
];
// Traffic and rivals only use the first four cars, so the road looks the same as before.
const TRAFFIC_CARS = CARS.slice(0,4);
export const EVENTS = [
  {id:'dockline', name:'Dockline Sprint', district:'East Docklands', distance:1550, difficulty:1, police:1, unlock:0, reward:360, seed:42919, description:'Race three rivals from the docks to the first interchange.'},
  {id:'foundry', name:'Foundry Run', district:'Foundry District', distance:2000, difficulty:2, police:2, unlock:1, reward:520, seed:97312, description:'A faster field and heavier traffic on the industrial spine.'},
  {id:'viaduct', name:'Viaduct Run', district:'North Viaduct', distance:2500, difficulty:3, police:2, unlock:2, reward:710, seed:178511, description:'Hold your line on the sweeping northern viaduct.'},
  {id:'crown', name:'Midnight Crown', district:'Central Heights', distance:3000, difficulty:4, police:3, unlock:3, reward:940, seed:610907, description:'Challenge the fastest field on the longest route.'}
];
function hashText(value) {
  let h = 2166136261;
  for (const character of value) h = Math.imul(h ^ character.charCodeAt(0), 16777619);
  return h >>> 0;
}
export function dailyEvent(date = new Date()) {
  const day = date.toISOString().slice(0,10);
  const seed = hashText(day);
  return {id:'daily-'+day, name:'Daily Run', district:'Night Network', date:day, distance:1850 + (seed % 7)*100, difficulty:2, police:2, unlock:0, reward:450, seed, description:'One seeded route and traffic grid for this UTC day.'};
}
function randomSource(seed) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}
// Two long, continuously differentiable bends and one broad district sweep.
export function roadCenter(d, seed=0) {
  const a = seed % 97 * 0.071, b = seed % 211 * 0.038;
  return 15*Math.sin(d*0.012+a) + 28*Math.sin(d*0.0054+b) + 11*Math.sin(d*0.018+b*.5);
}
export function roadHeading(d, seed=0) {
  const a = seed % 97 * 0.071, b = seed % 211 * 0.038;
  return Math.atan(.18*Math.cos(d*.012+a)+.1512*Math.cos(d*.0054+b)+.198*Math.cos(d*.018+b*.5));
}
function roadBend(d, seed) {
  const a = seed % 97 * .071, b = seed % 211 * .038;
  return -.00216*Math.sin(d*.012+a)-.00081648*Math.sin(d*.0054+b)-.003564*Math.sin(d*.018+b*.5);
}
export const RIVAL_NAMES = ['VIPER','KOJO','NOVA'];
const COP_PAINT = '#232c36';
const paint = ['#4e6470','#635a4b','#57353e','#6b7174','#263b3a','#85745c','#333b4e'];
function makeActor(sim, id, lane, distance, rivalIndex=null) {
  const rand = sim.random;
  const rival = rivalIndex !== null;
  const cruise = rival ? 37 + sim.event.difficulty*3.3 + (2-rivalIndex)*1.3 + rand()*1.4 : 13 + rand()*10;
  return {id, carId:TRAFFIC_CARS[Math.floor(rand()*TRAFFIC_CARS.length)].id, paint:paint[Math.floor(rand()*paint.length)],
    lane, x:LANES[lane], distance, speed:rival?0:cruise, yaw:0, cruise, rival,
    name:rival?RIVAL_NAMES[rivalIndex]:null, busted:false, bust:0, nearCop:false, pressure:false, finishTime:null,
    decision:rival ? .7+rand() : 3+rand()*6, swap:0, hitUntil:0, passed:false, damage:0, accel:rival?5.55+sim.event.difficulty*.38+rand()*.5:2.4};
}
const GHOST_INTERVAL = 0.2;
export function createRace({carId='coupe',event=EVENTS[0],upgrades={},ghost=null} = {}) {
  const car = CARS.find(item => item.id===carId) || CARS[0];
  const level = key => clamp(Math.trunc(Number(upgrades[key])||0),0,5);
  const sim = {event, seed:event.seed, carId:car.id, car, status:'running', reason:'', random:randomSource(event.seed),
    elapsed:0, distance:0, x:LANES[1], speed:0, gear:1, rpm:1050, nitro:100, health:100, position:4,
    boost:false, boosting:false, drift:0, steer:0, yaw:0, roll:0, pitch:0, impact:0, nearMiss:0, nearMisses:0,
    collisions:0, collisionSerial:0, shiftSerial:0, nearMissSerial:0, impactSide:0,
    countdown:3.2, goFlash:0, rev:0, revHold:0, spin:0, launch:'', notice:{text:'',t:0,kind:''}, noticeSerial:0,
    police:[], policeId:0, patrolsSpawned:0, carHits:0, policeCalled:false, heat:0, heatCool:0, bust:0, busted:false, copNear:0, copBehind:null, alertSerial:0, rivalBusts:0, bustSerial:0, sirenSerial:0,
    ending:false, endTime:0, finalPosition:0,
    rivals:[], traffic:[], trafficId:0, laneSpeed:0, rearSlip:0, wallDelay:0, shiftTime:0, nitroLock:false,
    topSpeed:(car.topSpeed/3.6)*(1+.034*level('engine')), acceleration:car.acceleration*(1+.05*level('engine')+.027*level('weight')),
    grip:(car.grip/85)*(1+.055*level('tyres')), lightness:1+.022*level('weight'), nitroDrain:16/(1+.15*level('nitro')),
    bestRival:0, firstFinish:null, ghost:ghost?.seed===event.seed && Array.isArray(ghost?.samples) ? ghost : null,
    ghostFrame:null, nextSample:GHOST_INTERVAL, recording:[0,Math.round(LANES[1]*100),0], settled:false,
    // Stable identity prevents an outcome from being credited twice by the app.
    runId:globalThis.crypto?.randomUUID?.() || Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)};
  [0,2,3].forEach((lane,i)=>sim.rivals.push(makeActor(sim,'r'+i,lane,5+i*3,i)));
  let start = 80;
  while (start < 490) {
    sim.traffic.push(makeActor(sim,'t'+sim.trafficId++,Math.floor(sim.random()*4),start));
    start += 33 + sim.random()*23 - event.difficulty*2;
  }
  updateGhost(sim);
  return sim;
}
function stepPlayer(s, input, dt) {
  const accel = clamp(Number(input.throttle)||0,0,1), brake = clamp(Number(input.brake)||0,0,1);
  const steer = clamp(Number(input.steer)||0,-1,1);
  const handbrake = !!input.handbrake && s.speed>5;
  const fraction = s.speed/s.topSpeed;
  s.steer = damp(s.steer,steer,8,dt);
  if (!input.nitro || s.nitro>=20) s.nitroLock=false;
  s.boost = s.boosting = !!input.nitro && !s.nitroLock && s.nitro>.001 && !brake && !handbrake;
  s.nitro = clamp(s.nitro+(s.boost?-s.nitroDrain:2.3)*dt,0,100);
  if (s.nitro<=.001) s.nitroLock=true;
  const previousSpeed = s.speed;
  s.spin=Math.max(0,s.spin-dt);
  const engine = s.acceleration*(1-.68*fraction**1.45)*(s.shiftTime>0 ? .42 : 1)*(s.spin>0 ? .5 : 1);
  const resistance = .4+.00063*s.speed*s.speed + (accel===0 && !s.boost ? .5 : 0);
  const dv = engine*accel + (s.boost ? 7.4*(1-.3*fraction) : 0) - 13.6*brake*s.grip - (handbrake ? 5 : 0) - resistance;
  s.speed=clamp(s.speed+dv*dt,0,s.topSpeed*(s.boost?1.19:Math.max(1,fraction-.085*dt)));
  s.shiftTime=Math.max(0,s.shiftTime-dt);
  const lim=[0,.16,.31,.48,.65,.83,1.21];
  let g=s.gear;
  if (g<6 && fraction>lim[g]+.018) g++;
  else if (g>1 && fraction<lim[g-1]-.045) g--;
  if (g!==s.gear) { s.gear=g; s.shiftTime=.135; s.shiftSerial++; }
  const gearFraction=clamp((fraction-lim[g-1])/(lim[g]-lim[g-1]),0,1);
  s.rpm=g===1 ? 970+5600*gearFraction+390*accel : 3350+3300*gearFraction;
  const directionStrength = (1-Math.exp(-s.speed*.15))*s.steer;
  const cornering = .78+.22*s.grip;
  const target = directionStrength*(6.5+5.25*fraction)*cornering/(1+.22*fraction*fraction);
  const bend = roadBend(s.distance,s.seed);
  const bendPull = -bend*s.speed*s.speed*.14/s.grip;
  const slipTarget = handbrake ? s.steer*(.32+.6*fraction)/s.grip : 0;
  s.rearSlip=damp(s.rearSlip,slipTarget,handbrake?2.5:4*s.grip,dt);
  s.drift = clamp(Math.abs(s.rearSlip)*1.8,0,1);
  s.laneSpeed=damp(s.laneSpeed,target+s.rearSlip*4.4+bendPull,handbrake?2.9:5.5*s.grip*s.lightness,dt);
  s.x += s.laneSpeed*dt;
  s.wallDelay=Math.max(0,s.wallDelay-dt);
  if (Math.abs(s.x)>WALL) {
    const side=Math.sign(s.x), strike=Math.max(0,s.laneSpeed*side);
    s.x=side*WALL;
    if (s.speed>3 && s.wallDelay<=0 && strike>.2) {
      const damage=clamp(5+strike*1.18+s.speed*.05,5,24);
      hit(s,damage,side);
      s.speed*=.85;
      s.wallDelay=.82;
    }
    s.laneSpeed=-side*Math.min(1.2,strike*.2);
  }
  s.yaw=damp(s.yaw,Math.atan2(s.laneSpeed,Math.max(6,s.speed))*.57+s.rearSlip*.33,10,dt);
  s.roll=damp(s.roll,-s.steer*Math.min(.064,.018+.045*fraction)/s.grip,6,dt);
  s.pitch=damp(s.pitch,clamp((s.speed-previousSpeed)/dt*.003,-.052,.031),7.5,dt);
  s.distance+=s.speed*dt;
}
function hit(s,damage,side) {
  s.health=Math.max(0,s.health-damage); s.collisions++; s.collisionSerial++;
  s.impact=1; s.impactSide=side;
}
function laneRoom(s,actor,lane,all) {
  let ahead=220,behind=220;
  const x=LANES[lane];
  for (const other of all) {
    if (actor===other || Math.abs(other.x-x)>2 && other.lane!==lane) continue;
    const gap=other.distance-actor.distance;
    if (gap>=0) ahead=Math.min(ahead,gap); else behind=Math.min(behind,-gap);
  }
  if (Math.abs(s.x-x)<2.1) {
    const gap=s.distance-actor.distance;
    if (gap>=0) ahead=Math.min(ahead,gap); else behind=Math.min(behind,-gap);
  }
  return {ahead,behind};
}
function driveActor(s,a,all,dt,playerPreviousDistance) {
  const previousDistance=a.distance;
  let targetSpeed=a.cruise;
  if (a.busted) {
    // Pulled over: drift to the nearest edge and stop.
    a.lane=a.x<0?0:3; targetSpeed=0;
  } else if (a.rival) {
    // Bounded catch-up: no teleportation and no material speed advantage when ahead.
    targetSpeed*=1+clamp((s.distance-a.distance)/300,-.09,.072);
    if (a.pressure) targetSpeed*=1.07; // running from the police
    targetSpeed*=1-.3*a.damage; // a rival you have hit is slower for the rest of the race
  }
  const room=laneRoom(s,a,a.lane,all);
  a.decision-=dt;
  if (!a.busted && a.decision<=0 && Math.abs(a.x-LANES[a.lane])<.28) {
    const needsPass=room.ahead < (a.rival?34:23);
    if (needsPass || (!a.rival && s.random()<.12)) {
      const direction=s.random()<.5 ? -1:1;
      const choices=[a.lane+direction,a.lane-direction].filter(l=>l>=0 && l<4);
      for (const l of choices) {
        const next=laneRoom(s,a,l,all);
        if (next.ahead>Math.max(room.ahead+7,21) && next.behind>(a.rival?14:21)) { a.lane=l;break; }
      }
    }
    a.decision=(a.rival?.65:3.8)+s.random()*(a.rival?.9:4.4);
  }
  if (room.ahead<16 && Math.abs(a.x-LANES[a.lane])<1.1) {
    targetSpeed*=clamp((room.ahead-3)/13,.13,1);
  }
  const delta = clamp(targetSpeed-a.speed,-(a.busted?12:8.1)*dt,a.accel*(1-.3*a.damage)*dt);
  const oldX=a.x;
  a.speed=Math.max(0,a.speed+delta);
  a.x=damp(a.x,LANES[a.lane],a.rival?1.65:1.0,dt);
  a.yaw=damp(a.yaw,Math.atan2((a.x-oldX)/dt,Math.max(5,a.speed)),6,dt);
  a.distance+=a.speed*dt;
  if (a.rival && a.finishTime===null && !a.busted && a.distance>=s.event.distance) a.finishTime=s.elapsed-(a.distance-s.event.distance)/Math.max(1,a.speed);
  const dz=a.distance-s.distance, dx=a.x-s.x;
  if (!s.ending && Math.abs(dz)<3.85 && Math.abs(dx)<1.70 && s.elapsed>=a.hitUntil && s.speed>2) {
    const relative=s.speed-a.speed;
    hit(s,clamp(10+Math.abs(relative)*.49+Math.abs(s.laneSpeed)*.52,10,34),Math.sign(dx)||1);
    s.speed=Math.max(0,relative>0?Math.min(s.speed*.79,a.speed+1):s.speed*.88);
    s.laneSpeed-=Math.sign(dx||1)*3;
    a.hitUntil=s.elapsed+1.55; a.passed=true;
    if (a.rival) {
      // Hitting a fellow racer damages his car and slows him down.
      a.damage=Math.min(1,a.damage+.25); a.speed*=.8;
      say(s,a.name+' is damaged and slowing down',2400,'good');
    }
    // Police are only alerted on every second car you hit.
    s.carHits++;
    if (s.carHits>=2) {
      s.carHits=0; s.policeCalled=true;
      alertPolice(s,a.rival?'You hit a rival again! Police alerted':'You hit another car! Police alerted');
    } else if (!a.rival) say(s,'You hit a car. One more and the police are alerted',2800,'police');
  } else if (!s.ending && !a.passed && a.distance-s.distance<=0 && previousDistance-playerPreviousDistance>0) {
    a.passed=true;
    if (Math.abs(dx)>=1.7 && Math.abs(dx)<3.25 && s.speed-a.speed>5) {
      s.nearMiss=1; s.nearMisses++; s.nearMissSerial++; s.nitro=Math.min(100,s.nitro+6);
    }
  }
}
function refillTraffic(s) {
  for (const a of s.traffic) {
    if (a.distance>=s.distance-65 && a.distance<=s.distance+610) continue;
    let farthest=s.distance+125;
    for(const v of s.traffic) if (v!==a && v.distance<s.distance+500) farthest=Math.max(farthest,v.distance);
    const distance=Math.max(s.distance+230,Math.min(s.distance+550,farthest+30+s.random()*28-s.event.difficulty*2));
    Object.assign(a,makeActor(s,a.id,Math.floor(s.random()*4),distance));
  }
}
function updateGhost(s) {
  const g=s.ghost;
  if (!g || g.samples.length<3 || s.elapsed>(g.duration??Infinity)) {s.ghostFrame=null;return;}
  const last=g.samples.length/3-1;
  const frame=Math.min(s.elapsed/GHOST_INTERVAL,last);
  const i=Math.floor(frame)*3,j=Math.min(last*3,i+3),f=frame%1;
  const interpolate=(k,scale)=>(g.samples[i+k]+(g.samples[j+k]-g.samples[i+k])*f)/scale;
  s.ghostFrame={carId:g.carId||'coupe',distance:interpolate(0,10),x:interpolate(1,100),yaw:interpolate(2,1000)};
}

/* ---------------- police ---------------- */
function say(s,text,t=2400,kind='') { s.notice={text,t,kind}; s.noticeSerial++; }
function rearMost(s) {
  let d=s.distance, v=s.speed;
  for (const r of s.rivals) if (!r.busted && r.distance<d) {d=r.distance; v=r.speed;}
  return {d,v};
}
function spawnCop(s,hunt,gap) {
  const base=hunt==='player' ? {d:s.distance,v:s.speed} : rearMost(s);
  const c={id:'p'+(s.policeId++), carId:'coupe', paint:COP_PAINT, police:true, hunt,
    x:LANES[Math.floor(s.random()*4)], distance:base.d-gap, speed:Math.max(24,base.v*.95), yaw:0, hitUntil:0, hitRival:0, target:'', dodge:null};
  s.police.push(c); s.sirenSerial++;
  return c;
}
export function alertPolice(s,text) {
  if (s.ending) return;
  s.heat=Math.min(3,s.heat+1); s.heatCool=0; s.alertSerial++;
  say(s,text,3000,'police');
}
function driveCop(s,c,racers,dt) {
  let t=null;
  if (c.hunt==='player') t=s;
  else {
    let best=1e9;
    for (const r of racers) {
      if (r.busted) continue;
      const gap=r.distance-c.distance, score=gap>=0 ? gap : 260-gap;
      if (score<best) {best=score; t=r;}
    }
    if (!t) t=s;
  }
  c.target=t===s ? 'player' : t.id;
  const gap=t.distance-c.distance;
  const cap=c.hunt==='player' ? 54+s.event.difficulty*1.6 : 47+(s.event.police||1)*2.6;
  const want=clamp(t.speed+clamp(gap*.2,-10,16)+(c.hunt==='player'?3:1.5),0,cap);
  let tx=t.x, limit=want;
  let nearest=null;
  for (const o of s.traffic) {
    const dz=o.distance-c.distance;
    if (dz>2 && dz<26 && Math.abs(o.x-c.x)<2.5 && (!nearest || dz<nearest.distance-c.distance)) nearest=o;
  }
  if (nearest) {
    let dir=nearest.x>c.x ? -1 : 1;
    if (Math.abs(nearest.x+dir*3.4)>WALL-.7) dir=-dir;
    tx=nearest.x+dir*3.4;
    if (nearest.distance-c.distance<11) limit=Math.min(limit,nearest.speed+1.5);
  }
  const oldX=c.x;
  c.speed=Math.max(0,c.speed+clamp(limit-c.speed,-12*dt,9.5*dt));
  c.x=damp(c.x,clamp(tx,-WALL+.8,WALL-.8),2.4,dt);
  c.yaw=damp(c.yaw,Math.atan2((c.x-oldX)/dt,Math.max(5,c.speed)),6,dt);
  c.distance+=c.speed*dt;
}
function stepPolice(s,dt) {
  const level=s.event.police||1;
  if (s.policeCalled && s.patrolStart===undefined) s.patrolStart=s.elapsed+4; // first patrol arrives 4 seconds after the alert
  while (s.policeCalled && s.patrolsSpawned<level && s.elapsed>=s.patrolStart+s.patrolsSpawned*17) {
    spawnCop(s,null,95); s.patrolsSpawned++;
    say(s,s.patrolsSpawned===1 ? 'Police are on the road!' : 'Another patrol has joined',2600,'police');
  }
  const hunters=s.police.filter(c=>c.hunt==='player');
  if (s.heat>hunters.length && s.police.length<7) spawnCop(s,'player',95);
  else if (s.heat<hunters.length) hunters.sort((a,b)=>a.distance-b.distance)[0].hunt=null;
  // Patrols that fall far behind everyone rejoin the road nearer the field.
  const rear=rearMost(s);
  for (const c of s.police) if (!c.hunt && c.distance<rear.d-380) {c.distance=rear.d-110; c.speed=Math.max(24,rear.v);}
  for (const r of s.rivals) {r.pressure=false; r.nearCop=false;}
  for (const c of s.police) for (const r of s.rivals) {
    const gap=r.distance-c.distance;
    if (gap>0 && gap<30 && Math.abs(c.x-r.x)<5) r.pressure=true;
  }
  const racers=[s,...s.rivals];
  let near=0, minGap=1e9, behind=null;
  for (const c of s.police) {
    driveCop(s,c,racers,dt);
    const dz=c.distance-s.distance, dx=c.x-s.x;
    minGap=Math.min(minGap,Math.abs(dz));
    if (dz<0 && (behind===null || -dz<behind)) behind=-dz;
    if (Math.abs(dz)<7.5 && Math.abs(dx)<3.4) near++;
    if (Math.abs(dz)<3.9 && Math.abs(dx)<1.75 && s.elapsed>=c.hitUntil) {
      c.hitUntil=s.elapsed+1.1; hit(s,8,Math.sign(-dx)||1); s.speed*=.93; s.bust=Math.min(1,s.bust+.12);
    }
    for (const r of s.rivals) {
      if (r.busted) continue;
      const rz=Math.abs(c.distance-r.distance), rx=Math.abs(c.x-r.x);
      if (rz<8 && rx<3.4) {r.nearCop=true; r.bust+=dt*.42;}
      if (rz<3.9 && rx<1.75 && s.elapsed>=c.hitRival) {c.hitRival=s.elapsed+1.2; r.speed*=.7; r.bust+=.25;}
    }
  }
  for (const r of s.rivals) {
    if (r.busted) continue;
    if (!r.nearCop) r.bust=Math.max(0,r.bust-.35*dt);
    if (r.bust>=1) {
      r.busted=true; s.rivalBusts++; s.bustSerial++;
      say(s,r.name+' was busted!',2600,'good');
    }
  }
  // Escape: a hunter that stays far behind you for a few seconds gives up and the heat drops.
  for (const c of s.police) {
    if (c.hunt!=='player') {c.lost=0; continue;}
    c.lost = s.distance-c.distance>130 ? (c.lost||0)+dt : 0;
  }
  const gaveUp=s.police.find(c=>c.hunt==='player' && c.lost>5);
  if (gaveUp && !s.busted) {
    gaveUp.hunt=null; gaveUp.lost=0; s.heat=Math.max(0,s.heat-1); s.heatCool=0;
    say(s,s.heat>0?'You lost one patrol':'You lost the police!',2800,'good');
  }
  s.bust=clamp(s.bust+(near ? (.25+.10*Math.min(2,near))*dt : -.7*dt),0,1);
  s.copNear=s.police.length ? clamp(1-minGap/170,0,1) : 0;
  s.copBehind=behind!==null && behind<140 ? behind : null;
  if (s.heat>0) {
    const closeHunter=s.police.some(c=>c.hunt==='player' && Math.abs(c.distance-s.distance)<90);
    s.heatCool=closeHunter ? 0 : s.heatCool+dt;
    if (s.heatCool>9) {s.heat--; s.heatCool=0; say(s,'Heat is dropping',2200,'good');}
  }
  if (s.bust>=1 && !s.busted) {
    s.busted=true; s.bustSerial++; s.status='lost'; s.reason='Busted by the police';
  }
}
function stepCountdown(s,input,dt) {
  const throttle=clamp(Number(input.throttle)||0,0,1);
  s.countdown=Math.max(0,s.countdown-dt);
  s.rev=damp(s.rev,throttle,6,dt);
  s.revHold=throttle>.5 ? s.revHold+dt : 0;
  s.rpm=1000+4300*s.rev;
  if (s.countdown<=0) {
    s.goFlash=1;
    if (s.revHold>.05 && s.revHold<=1.3) {
      s.speed=7; s.nitro=Math.min(100,s.nitro+15); s.launch='perfect'; say(s,'Perfect launch!',1800,'good');
    } else if (s.revHold>1.3) {
      s.spin=.9; s.launch='spin'; say(s,'Wheelspin! Release the gas before GO',2000);
    }
  }
  updateGhost(s);
  return s;
}
// After the flag the world keeps moving while the player coasts, is boxed in, or limps to a stop.
export function stepEnding(s,dt) {
  dt=Math.min(Math.max(0,dt),.05); s.ending=true; s.endTime+=dt;
  const decel=s.busted ? 20 : s.health<=0 ? 15 : 8;
  s.speed=Math.max(0,s.speed-decel*dt);
  s.laneSpeed=damp(s.laneSpeed,0,3,dt); s.steer=damp(s.steer,0,6,dt); s.rearSlip=damp(s.rearSlip,0,3,dt);
  s.drift=damp(s.drift,0,3,dt); s.boost=false; s.boosting=false; s.rpm=damp(s.rpm,1250,2,dt);
  s.impact=Math.max(0,s.impact-dt*1.9); s.nearMiss=Math.max(0,s.nearMiss-dt);
  if (!s.busted && s.health>0) s.x=damp(s.x,clamp(s.x,-4.4,4.4),2,dt);
  s.x+=s.laneSpeed*dt; s.distance+=s.speed*dt;
  s.yaw=damp(s.yaw,s.health<=0 ? .55 : 0,2,dt);
  const all=[...s.rivals,...s.traffic];
  for (const a of all) driveActor(s,a,all,dt,s.distance);
  refillTraffic(s);
  const racers=[s,...s.rivals];
  s.police.forEach((c,i)=>{
    if (s.busted && i<3) {
      const off=[-8,9,0][i], side=[0,0,i===2?(s.x<0?2.4:-2.4):0][i];
      c.distance=damp(c.distance,s.distance+off,3,dt); c.x=damp(c.x,clamp(s.x+side,-WALL+.8,WALL-.8),3,dt);
      c.speed=s.speed; c.yaw=damp(c.yaw,0,4,dt);
    } else driveCop(s,c,racers,dt);
  });
  s.copNear=s.police.length ? 1 : 0;
  return s;
}
export function standings(s) {
  const total=s.event.distance;
  const rows=[];
  const crossed=s.distance>=total && !s.busted && s.health>0;
  rows.push({name:'You',you:true,state:crossed?'finished':s.busted?'busted':s.health<=0?'dnf':'racing',time:crossed?s.elapsed:null,left:Math.max(0,total-s.distance)});
  for (const r of s.rivals) {
    if (r.busted) rows.push({name:r.name,state:'busted',time:null,left:Math.max(0,total-r.distance)});
    else if (r.finishTime!==null) rows.push({name:r.name,state:'finished',time:r.finishTime,left:0});
    else rows.push({name:r.name,state:'racing',time:null,left:Math.max(0,total-r.distance),eta:s.elapsed+Math.max(0,total-r.distance)/Math.max(18,r.speed)});
  }
  const rank=r=>r.state==='finished'?0:r.state==='racing'?1:2;
  rows.sort((a,b)=>rank(a)-rank(b)||(rank(a)===0?a.time-b.time:a.left-b.left));
  rows.forEach((r,i)=>r.place=i+1);
  return rows;
}
export function stepRace(s,input={},dt=1/60) {
  if (s.status!=='running' || !(dt>0)) return s;
  dt=Math.min(dt,.05);
  if (s.countdown>0) return stepCountdown(s,input,dt);
  const prev=s.distance;
  s.elapsed+=dt; s.goFlash=Math.max(0,s.goFlash-dt); s.notice.t=Math.max(0,s.notice.t-dt);
  s.impact=Math.max(0,s.impact-dt*1.9);
  s.nearMiss=Math.max(0,s.nearMiss-dt*.80);
  stepPlayer(s,input,dt);
  stepPolice(s,dt);
  const all=[...s.rivals,...s.traffic];
  for(const a of all) driveActor(s,a,all,dt,prev);
  refillTraffic(s);
  const live=s.rivals.filter(a=>!a.busted);
  s.bestRival=Math.max(0,...live.map(a=>a.distance));
  s.position=1+live.filter(a=>a.distance>s.distance).length;
  if(s.firstFinish===null && s.bestRival>=s.event.distance) s.firstFinish=s.elapsed;
  if(s.busted) {/* status already set by the police step */}
  else if(s.health<=0) {s.status='lost';s.reason='Vehicle disabled';}
  else if(s.distance>=s.event.distance) {
    s.distance=s.event.distance;
    s.status=s.position===1 && (s.firstFinish===null || s.firstFinish===s.elapsed) ? 'won':'lost';
    s.reason=s.status==='won'?'First across the line':'Rival finished first';
  } else if(s.firstFinish!==null && s.elapsed-s.firstFinish>12) {s.status='lost';s.reason='Rival finished first';}
  if(s.status!=='running') s.finalPosition=s.position;
  if(s.elapsed>=s.nextSample-1e-7) {
    s.recording.push(Math.round(s.distance*10),Math.round(s.x*100),Math.round(s.yaw*1000));
    s.nextSample+=GHOST_INTERVAL;
  }
  updateGhost(s);
  return s;
}
export function makeGhost(sim) {
  return {seed:sim.seed, carId:sim.carId,duration:sim.elapsed, samples:sim.recording.slice()};
}
