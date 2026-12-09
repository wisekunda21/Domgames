// All distances are metres, speeds are m/s and fixed updates use seconds.
// x is measured right of centre. Forward is -Z in the renderer.
export const LANES = [-5.175, -1.725, 1.725, 5.175];
export const ROAD_EDGE = 7.3;
const WALL = ROAD_EDGE - 1.04;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const damp = (v, target, rate, dt) => v + (target - v) * (1 - Math.exp(-rate * dt));

export const CARS = [
  {id:'coupe', name:'Rook GT', description:'Balanced rear-drive coupé', unlock:0, topSpeed:209, acceleration:7.35, grip:84, mass:1450},
  {id:'hatch', name:'Kestrel RS', description:'Agile short-wheelbase hatch', unlock:1, topSpeed:203, acceleration:7.8, grip:95, mass:1220},
  {id:'muscle', name:'Bastion V8', description:'High-torque grand tourer', unlock:2, topSpeed:225, acceleration:8.1, grip:73, mass:1710},
  {id:'supercar', name:'Vesper R', description:'Low-slung mid-engine exotic', unlock:3, topSpeed:243, acceleration:8.6, grip:91, mass:1340}
];
export const EVENTS = [
  {id:'dockline', name:'Dockline Sprint', district:'East Docklands', distance:1550, difficulty:1, unlock:0, reward:360, seed:42919, description:'Race three rivals from the docks to the first interchange.'},
  {id:'foundry', name:'Foundry Run', district:'Foundry District', distance:2000, difficulty:2, unlock:1, reward:520, seed:97312, description:'A faster field and heavier traffic on the industrial spine.'},
  {id:'viaduct', name:'Viaduct Run', district:'North Viaduct', distance:2500, difficulty:3, unlock:2, reward:710, seed:178511, description:'Hold your line on the sweeping northern viaduct.'},
  {id:'crown', name:'Midnight Crown', district:'Central Heights', distance:3000, difficulty:4, unlock:3, reward:940, seed:610907, description:'Challenge the fastest field on the longest route.'}
];
function hashText(value) {
  let h = 2166136261;
  for (const character of value) h = Math.imul(h ^ character.charCodeAt(0), 16777619);
  return h >>> 0;
}
export function dailyEvent(date = new Date()) {
  const day = date.toISOString().slice(0,10);
  const seed = hashText(day);
  return {id:'daily-'+day, name:'Daily Run', district:'Night Network', date:day, distance:1850 + (seed % 7)*100, difficulty:2, unlock:0, reward:450, seed, description:'One seeded route and traffic grid for this UTC day.'};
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
const paint = ['#4e6470','#635a4b','#57353e','#6b7174','#263b3a','#85745c','#333b4e'];
function makeActor(sim, id, lane, distance, rivalIndex=null) {
  const rand = sim.random;
  const rival = rivalIndex !== null;
  const cruise = rival ? 37 + sim.event.difficulty*3.3 + (2-rivalIndex)*1.3 + rand()*1.4 : 13 + rand()*10;
  return {id, carId:CARS[Math.floor(rand()*CARS.length)].id, paint:paint[Math.floor(rand()*paint.length)],
    lane, x:LANES[lane], distance, speed:rival?0:cruise, yaw:0, cruise, rival,
    decision:rival ? .7+rand() : 3+rand()*6, swap:0, hitUntil:0, passed:false, accel:rival?5.55+sim.event.difficulty*.38+rand()*.5:2.4};
}
const GHOST_INTERVAL = 0.2;
export function createRace({carId='coupe',event=EVENTS[0],upgrades={},ghost=null} = {}) {
  const car = CARS.find(item => item.id===carId) || CARS[0];
  const level = key => clamp(Math.trunc(Number(upgrades[key])||0),0,5);
  const sim = {event, seed:event.seed, carId:car.id, car, status:'running', reason:'', random:randomSource(event.seed),
    elapsed:0, distance:0, x:LANES[1], speed:0, gear:1, rpm:1050, nitro:100, health:100, position:4,
    boost:false, boosting:false, drift:0, steer:0, yaw:0, roll:0, pitch:0, impact:0, nearMiss:0, nearMisses:0,
    collisions:0, collisionSerial:0, shiftSerial:0, nearMissSerial:0, impactSide:0,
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
  const engine = s.acceleration*(1-.68*fraction**1.45)*(s.shiftTime>0 ? .42 : 1);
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
  if (a.rival) {
    // Bounded catch-up: no teleportation and no material speed advantage when ahead.
    targetSpeed*=1+clamp((s.distance-a.distance)/300,-.09,.072);
  }
  const room=laneRoom(s,a,a.lane,all);
  a.decision-=dt;
  if (a.decision<=0 && Math.abs(a.x-LANES[a.lane])<.28) {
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
  const delta = clamp(targetSpeed-a.speed,-8.1*dt,a.accel*dt);
  const oldX=a.x;
  a.speed=Math.max(0,a.speed+delta);
  a.x=damp(a.x,LANES[a.lane],a.rival?1.65:1.0,dt);
  a.yaw=damp(a.yaw,Math.atan2((a.x-oldX)/dt,Math.max(5,a.speed)),6,dt);
  a.distance+=a.speed*dt;
  const dz=a.distance-s.distance, dx=a.x-s.x;
  if (Math.abs(dz)<3.85 && Math.abs(dx)<1.70 && s.elapsed>=a.hitUntil && s.speed>2) {
    const relative=s.speed-a.speed;
    hit(s,clamp(10+Math.abs(relative)*.49+Math.abs(s.laneSpeed)*.52,10,34),Math.sign(dx)||1);
    s.speed=Math.max(0,relative>0?Math.min(s.speed*.79,a.speed+1):s.speed*.88);
    s.laneSpeed-=Math.sign(dx||1)*3;
    a.hitUntil=s.elapsed+1.55; a.passed=true;
  } else if (!a.passed && a.distance-s.distance<=0 && previousDistance-playerPreviousDistance>0) {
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
export function stepRace(s,input={},dt=1/60) {
  if (s.status!=='running' || !(dt>0)) return s;
  dt=Math.min(dt,.05);
  const prev=s.distance;
  s.elapsed+=dt;
  s.impact=Math.max(0,s.impact-dt*1.9);
  s.nearMiss=Math.max(0,s.nearMiss-dt*.80);
  stepPlayer(s,input,dt);
  const all=[...s.rivals,...s.traffic];
  for(const a of all) driveActor(s,a,all,dt,prev);
  refillTraffic(s);
  s.bestRival=Math.max(...s.rivals.map(a=>a.distance));
  s.position=1+s.rivals.filter(a=>a.distance>s.distance).length;
  if(s.firstFinish===null && s.bestRival>=s.event.distance) s.firstFinish=s.elapsed;
  if(s.health<=0) {s.status='lost';s.reason='Vehicle disabled';}
  else if(s.distance>=s.event.distance) {
    s.distance=s.event.distance;
    s.status=s.position===1 && (s.firstFinish===null || s.firstFinish===s.elapsed) ? 'won':'lost';
    s.reason=s.status==='won'?'First across the line':'Rival finished first';
  } else if(s.firstFinish!==null && s.elapsed-s.firstFinish>12) {s.status='lost';s.reason='Rival finished first';}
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
