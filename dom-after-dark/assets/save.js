import {CARS, EVENTS, makeGhost} from './sim.js';

export const SAVE_KEY='domad-underground-v1';
export const UPGRADE_LIMIT=5;
const costs={engine:170,tyres:120,nitro:150,weight:140};
const careerIds=new Set(EVENTS.map(e=>e.id));
const eventKey = key=>careerIds.has(key) || /^daily-\d{4}-\d{2}-\d{2}$/.test(key);
const validCar = id=>CARS.some(c=>c.id===id);
const integer=(n, max=999999999)=>Math.min(max,Math.max(0,Number.isFinite(Number(n))?Math.floor(Number(n)):0));
function defaultGraphics() {
  const small=(globalThis.matchMedia?.('(max-width: 900px), (max-height: 540px)')?.matches ?? false);
  const cores=globalThis.navigator?.hardwareConcurrency;
  return small || (cores && cores<=6) ? 'Medium':'High';
}
function read(key) {
  try {const data=globalThis.localStorage?.getItem(key);return data===null || data===undefined ? null:JSON.parse(data);}
  catch {return null;}
}
function upgradeLevels(value) {
  return Object.fromEntries(Object.keys(costs).map(k=>[k,integer(value?.[k],UPGRADE_LIMIT)]));
}
function legacy() {
  const levels=read('domad-race-levels');
  return {credits:integer(read('domad-race-credits')),
    legacyBest:Math.max(integer(read('domad-race-best')),integer(read('domad-best-race'))),
    upgrades:upgradeLevels({engine:integer(levels?.engine)-1,tyres:integer(levels?.handling)-1,nitro:integer(levels?.nitro)-1})};
}
function validGhost(g) {
  return g && validCar(g.carId) && Number.isFinite(g.seed) && g.duration>0 && g.duration<1800 &&
    Array.isArray(g.samples) && g.samples.length>=3 && g.samples.length<=27006 &&
    g.samples.length%3===0 && g.samples.every(n=>Number.isFinite(n) && Math.abs(n)<1e6);
}
function normalize(raw) {
  const cleared=EVENTS.filter(e=>Array.isArray(raw.cleared) && raw.cleared.includes(e.id)).map(e=>e.id);
  // Progression is linear. Incomplete/corrupt achievement arrays cannot unlock later cars.
  const chain=cleared.slice(0,EVENTS.findIndex(e=>!cleared.includes(e.id))<0?EVENTS.length:EVENTS.findIndex(e=>!cleared.includes(e.id)));
  const car=CARS.find(c=>c.id===raw.selectedCar && c.unlock<=chain.length) || CARS[0];
  const bests=Object.fromEntries(Object.entries(raw.bests||{}).filter(([k,v])=>eventKey(k)&&Number.isFinite(v)&&v>0&&v<1800));
  const ghosts=Object.fromEntries(Object.entries(raw.ghosts||{}).filter(([k,g])=>eventKey(k)&&bests[k]&&validGhost(g)));
  const recentDaily=Object.keys(ghosts).filter(k=>k.startsWith('daily-')).sort().slice(-7);
  for(const key of Object.keys(ghosts)) if(key.startsWith('daily-') && !recentDaily.includes(key)) delete ghosts[key];
  return {version:1,selectedCar:car.id, paint:/^#[0-9a-f]{6}$/i.test(raw.paint||'')?raw.paint:'#903426',
    credits:integer(raw.credits),legacyBest:integer(raw.legacyBest),cleared:chain,
    upgrades:upgradeLevels(raw.upgrades),settings:{
      graphics:['High','Medium','Low'].includes(raw.settings?.graphics)?raw.settings.graphics:defaultGraphics(),
      sound:raw.settings?.sound!==false,camera:raw.settings?.camera==='hood'?'hood':'chase',
      ghost:raw.settings?.ghost!==false
    },bests,ghosts,settlements:Array.isArray(raw.settlements)?raw.settlements.filter(k=>typeof k==='string').slice(-64):[]};
}
export function loadSave() {
  const raw=read(SAVE_KEY);
  if(raw && typeof raw==='object' && raw.version===1) return normalize(raw);
  return normalize(legacy());
}
export function writeSave(save) {
  try {
    if(!globalThis.localStorage || (read(SAVE_KEY)?.version||0)>1) return false;
    globalThis.localStorage.setItem(SAVE_KEY,JSON.stringify(normalize(save)));return true;
  } catch {return false;}
}
export function upgradeCost(save,key) {
  if(!Object.hasOwn(costs,key) || integer(save.upgrades[key])>=UPGRADE_LIMIT) return Infinity;
  return costs[key]*(1+integer(save.upgrades[key]));
}
export function buyUpgrade(save,key) {
  const price=upgradeCost(save,key);
  if(!Number.isFinite(price) || integer(save.credits)<price) return false;
  save.credits=integer(save.credits)-price;save.upgrades[key]=integer(save.upgrades[key])+1;
  writeSave(save);
  return true;
}
export function settleRace(save,sim) {
  if(sim.status==='running' || sim.settled || save.settlements.includes(sim.runId)) return {reward:0,newBest:false};
  sim.settled=true;
  save.settlements.push(sim.runId);
  if(save.settlements.length>64) save.settlements.shift();
  const id=sim.event.id;
  const completed=sim.distance>=sim.event.distance;
  const won=sim.status==='won';
  const cleanBonus=Math.min(60,sim.nearMisses*12);
  const heatBonus=won ? Math.min(3,sim.heat||0)*60 : 0;
  const bustBonus=Math.min(3,sim.rivalBusts||0)*25;
  const reward=won ? sim.event.reward+cleanBonus+heatBonus+bustBonus : Math.floor(sim.event.reward*.2*Math.min(1,sim.distance/sim.event.distance))+cleanBonus;
  save.credits=integer(integer(save.credits)+reward);
  if(won && careerIds.has(id) && !save.cleared.includes(id) && sim.event.unlock<=save.cleared.length) save.cleared.push(id);
  const newBest=completed && (!save.bests[id] || sim.elapsed<save.bests[id]);
  if(newBest) {
    save.bests[id]=sim.elapsed; save.ghosts[id]=makeGhost(sim);
    const daily=Object.keys(save.ghosts).filter(k=>k.startsWith('daily-')).sort();
    while(daily.length>7) delete save.ghosts[daily.shift()];
  }
  const saved=writeSave(save);
  return {reward,newBest,saved,cleanBonus,heatBonus,bustBonus};
}
