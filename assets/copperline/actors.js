// Shared visual adapter, using only the site's bundled three.js r160.
import * as THREE from "../../dom-after-dark/assets/three.module.js";
import { GLTFLoader } from "../../dom-after-dark/assets/GLTFLoader.js";

const loader = new GLTFLoader(), cache = new Map();
export const mobile = navigator.maxTouchPoints > 0 || "ontouchstart" in window;
const remap = {
  "Hit reaction": "Hit", "Death (fall backward)": "Death",
  "Talk with gestures": "Talk", "Pistol aim": "Aim", "Pistol fire": "Shoot",
  "Rifle reload": "Reload", "Rifle aim idle": "LongAim", "Rifle fire (single)": "LongShoot",
  "Front kick": "Kick", "Jump land": "Land", "Sword slash": "Attack",
  "Sit idle (chair)": "SitInCar", "Sit down (chair)": "EnterVehicle",
  "Stand up (chair)": "ExitVehicle"
};
const alias = {Sit:"SitInCar", TalkGesture:"Talk", Enter:"EnterVehicle", Exit:"ExitVehicle", HitReaction:"Hit"};
const speeds = { Walk:1.65, Run:3.4, Sprint:4.15 };
export function reportMissing(url, error) {
  console.error("New model failed",url,error);
  let notice=document.getElementById("artWarning");
  if (!notice) {
    notice=document.createElement("div");
    notice.id="artWarning";
    notice.setAttribute("role","alert");
    notice.style.cssText="position:fixed;z-index:99999;top:8px;left:10%;max-width:80%;padding:9px;background:#432b1d;color:white;font:14px sans-serif;pointer-events:none";
    document.body.appendChild(notice);
  }
  notice.textContent="Model unavailable — "+String(url).split("/").pop()+". Reload to retry.";
  clearTimeout(notice.handle);
  notice.handle=setTimeout(()=>notice.remove(),9000);
}
function source(url) {
  const key=String(url);
  if(!cache.has(key)) {
    const entry={refs:0,timer:0};
    entry.promise=loader.loadAsync(key).catch(error=>{
      cache.delete(key); reportMissing(key,error); throw error;
    });
    cache.set(key,entry);
  }
  return cache.get(key);
}
function release(url,entry) {
  if(--entry.refs>0)return;
  entry.timer=setTimeout(async()=>{
    if(entry.refs || entry!==cache.get(String(url))) return;
    cache.delete(String(url));
    const model=await entry.promise;
    const used=new Set();
    const free=x=>{if(x&&!used.has(x)){x.dispose();used.add(x)}};
    model.scene.traverse(n=>{
      if(n.isMesh){free(n.geometry);free(n.material.map);free(n.material);free(n.skeleton)}
    });
  },mobile?4000:15000);
}
function cloneRig(scene) {
  const root=scene.clone(true),pairs=new Map(),rigs=new Map();
  function link(a,b) {
    pairs.set(a,b);
    a.children.forEach((c,i)=>link(c,b.children[i]));
  }
  link(scene,root);
  scene.traverse(original=>{
    if(!original.isSkinnedMesh)return;
    const mesh=pairs.get(original);
    if(!rigs.has(original.skeleton)){
      const bones=original.skeleton.bones.map(b=>pairs.get(b));
      rigs.set(original.skeleton,new THREE.Skeleton(bones,original.skeleton.boneInverses));
    }
    mesh.bind(rigs.get(original.skeleton),original.bindMatrix);
    mesh.frustumCulled=false;
    mesh.castShadow=!mobile;
    mesh.receiveShadow=!mobile;
  });
  return root;
}
const props=new Set(["pistol","rifle","shotgun","machete","bat"]);
export async function loadActor(url,options={}) {
  const entry=source(url);
  clearTimeout(entry.timer);
  entry.refs++;
  const gltf=await entry.promise;
  const root=cloneRig(gltf.scene);
  if(options.scale)root.scale.setScalar(options.scale);
  const mixer=new THREE.AnimationMixer(root),clips={},actions={};
  for(const clip of gltf.animations)clips[remap[clip.name]||clip.name]=clip;
  // Both games move the actor vertically. Keep only the airborne pose on descent.
  if(clips.Jump){
    const jump=clips.Jump.clone();
    jump.tracks=jump.tracks.filter(t=>!t.name.endsWith("Hips.position"));
    clips.Jump=THREE.AnimationUtils.subclip(jump,"Jump",15,65,30);
    clips.Fall=THREE.AnimationUtils.subclip(jump,"Fall",40,48,30);
  }
  if(!clips.Idle)throw Error("Missing Idle in "+url);
  if(clips.Run)clips.Sprint=clips.Run.clone();
  for(const name of Object.keys(clips))actions[name]=mixer.clipAction(clips[name]);
  const weaponRoot=new THREE.Group(),socket=root.getObjectByName("WeaponR");
  weaponRoot.name="HeldProp";
  weaponRoot.visible=false;
  if(socket)socket.add(weaponRoot);
  let equipped="fists",current=null,onceActive=false,disposed=false;
  const shirts=[];
  if(/wisdom\.glb$/.test(url)) root.traverse(n=>{
    if(n.isMesh && /shirt/i.test(n.material.name)) {
      n.material=n.material.clone();
      shirts.push([n.material,n.material.color.clone()]);
    }
  });
  const actor={
    root,weaponRoot,clips,actions,mixer,ready:true,name:"",
    setPalette(value) {
      for(const [mat,base] of shirts){
        mat.color.copy(base);
        if(value && value.shirt)mat.color.set(value.shirt).multiplyScalar(2.4);
      }
    },
    setWeapon(kind) {
      if(!socket||!props.has(kind))kind="fists";
      if(equipped===kind)return weaponRoot;
      equipped=kind;
      weaponRoot.clear();
      // Slant long hand props away from the body so they read in the rear camera.
      if(kind==="bat"||kind==="machete")weaponRoot.rotation.set(1.15,0,.42);
      else weaponRoot.rotation.set(0,0,0);
      weaponRoot.visible=kind!=="fists";
      if(weaponRoot.visible) {
        const path=new URL(kind+".glb",import.meta.url).href;
        source(path).promise.then(asset=>{
          if(disposed||equipped!==kind||weaponRoot.children.length)return;
          weaponRoot.add(asset.scene.clone(true));
        }).catch(()=>{if(equipped===kind)equipped="fists"});
      }
      return weaponRoot;
    },
    play(name,once=false) {
      if(disposed)return;
      name=alias[name]||name;
      let key=name;
      if((equipped==="rifle"||equipped==="shotgun")&&actions["Long"+name])key="Long"+name;
      if(equipped==="bat" && name==="Punch")key="Attack";
      const next=actions[key]||actions.Idle;
      if(current===next&&onceActive===!!once&&actor.name===name)return;
      next.reset().setEffectiveWeight(1).setEffectiveTimeScale(1);
      next.clampWhenFinished=!!once;
      next.setLoop(once?THREE.LoopOnce:THREE.LoopRepeat,once?1:Infinity);
      if(current&&current!==next){current.fadeOut(.10);next.fadeIn(.10)}
      current=next;onceActive=!!once;actor.name=name;
      next.play();
    },
    restart(name,once=true,seconds){
      actor.name="";actor.play(name,once);
      if(seconds>0 && current && !/^(Death|Knockdown|Run)$/.test(name)){
        const length=current.getClip().duration;
        current.setEffectiveTimeScale(THREE.MathUtils.clamp(length/seconds,.5,4));
      }
    },
    update(dt,speed) {
      if(disposed)return;
      if(current&&speeds[actor.name]&&Number.isFinite(speed))
        current.setEffectiveTimeScale(THREE.MathUtils.clamp(Math.abs(speed)/speeds[actor.name],.05,2.1));
      mixer.update(THREE.MathUtils.clamp(dt,0,.1));
    },
    dispose(){
      if(disposed)return;
      disposed=true;mixer.stopAllAction();mixer.uncacheRoot(root);root.removeFromParent();
      const rigs=new Set();
      root.traverse(n=>{if(n.isSkinnedMesh)rigs.add(n.skeleton)});
      rigs.forEach(s=>s.dispose());
      shirts.forEach(([mat])=>mat.dispose());
      release(url,entry);
    }
  };
  actor.play("Idle");actor.update(0,0);
  return actor;
}
// Lightweight logical actors keep mission state even while no model is visible.
export function nearbyActor(model) {
  const root=new THREE.Group();
  let item=null,pending=false,version=0,clip="Idle",once=false,kind="fists",inactive=0,retry=0;
  function change(next) {
    if(next===model)return;
    model=next;version++;retry=0;
    if(item)item.dispose();
    item=null;
  }
  return {
    root,change,get name(){return clip},get ready(){return !!item},
    setWeapon(k){kind=k;if(item)item.setWeapon(k)},
    play(n,o=false){clip=n;once=o;if(item)item.play(n,o)},
    restart(n,o){clip=n;once=o;if(item)item.restart(n,o)},
    present(show,dt){
      root.visible=show;
      inactive=show?0:inactive+dt;
      if(!show){
        if(inactive>5&&item){item.dispose();item=null}
        return;
      }
      if(item||pending||performance.now()<retry)return;
      pending=true;
      const epoch=version;
      loadActor("assets/lusaka/people/"+model+".glb").then(a=>{
        if(epoch!==version||!root.visible){a.dispose();return}
        item=a;root.add(a.root);
        a.root.traverse(n=>{if(n.isMesh)n.castShadow=false});
        a.setWeapon(kind);a.play(clip,once);a.update(0,0);
      }).catch(()=>{retry=performance.now()+8000}).finally(()=>{pending=false});
    },
    update(dt,speed){if(item&&root.visible)item.update(dt,speed)}
  };
}
