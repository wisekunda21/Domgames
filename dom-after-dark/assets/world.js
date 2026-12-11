import * as T from './three.module.js';
import {EffectComposer} from './EffectComposer.js';
import {RenderPass} from './RenderPass.js';
import {UnrealBloomPass} from './UnrealBloomPass.js';
import {OutputPass} from './OutputPass.js';
import {RoomEnvironment} from './RoomEnvironment.js';
import {createCar} from './cars.js';
import {roadCenter,roadHeading} from './sim.js';
import {mesh,concreteTexture,softTexture,signTexture,disposeGroup} from './world-art.js';
import {NightRoad} from './world-road.js';
import {RaceEffects} from './world-weather.js';

const mix=T.MathUtils.lerp, clamp=T.MathUtils.clamp, TAU=2*Math.PI;
const V=(x,y,z)=>new T.Vector3(x,y,z);
function areaSpot(parent,position,target,color,intensity,angle,shadow=false) {
  const l=new T.SpotLight(color,intensity,30,angle,.58,2); l.position.set(...position);l.target.position.set(...target);
  parent.add(l,l.target);l.castShadow=shadow;l.shadow.bias=-.0004;l.shadow.normalBias=.024;l.shadow.mapSize.set(1024,1024);return l;
}
function makeGarage(scene) {
  const group=new T.Group();scene.add(group);
  const map=concreteTexture();map.repeat.set(6,3);
  const wallMat=new T.MeshStandardMaterial({color:0x56616a,roughness:.72,map});
  const black=new T.MeshStandardMaterial({color:0x242c34,metalness:.56,roughness:.42});
  const steel=new T.MeshStandardMaterial({color:0x6a747b,metalness:.77,roughness:.37});
  const grille=new T.MeshStandardMaterial({color:0x6c7476,metalness:.75,roughness:.51});
  const gold=new T.MeshStandardMaterial({color:0xb49b6d,metalness:.48,roughness:.48});
  const white=new T.MeshBasicMaterial({color:new T.Color(3.4,3.35,3.0)});
  const blue=new T.MeshBasicMaterial({color:new T.Color(1.9,2.4,2.65)});
  const red=new T.MeshBasicMaterial({color:new T.Color(1.76,.105,.039)});
  const batches=new Map();const box=new T.BoxGeometry(1,1,1),m=new T.Object3D();
  const block=(mat,x,y,z,w,h,l,rz=0,ry=0)=>{
    m.position.set(x,y,z);m.scale.set(w,h,l);m.rotation.set(0,ry,rz);m.updateMatrix();
    if(!batches.has(mat))batches.set(mat,[]);batches.get(mat).push(m.matrix.clone());
  };
  const floor=new T.MeshPhysicalMaterial({color:0x4b5155,roughness:.31,metalness:.62,clearcoat:.52,clearcoatRoughness:.27,envMapIntensity:.65});
  mesh(group,new T.RingGeometry(3.17,65,96).rotateX(-Math.PI/2),floor,0,.019).receiveShadow=true;
  const plate=new T.MeshPhysicalMaterial({color:0x5d6264,roughness:.24,metalness:.72,clearcoat:.59,clearcoatRoughness:.21,envMapIntensity:.77,transparent:true,opacity:.86,depthWrite:false});
  const turntable=mesh(group,new T.CircleGeometry(3.18,96).rotateX(-Math.PI/2),plate,0,.025);turntable.renderOrder=1;turntable.receiveShadow=true;
  mesh(group,new T.CircleGeometry(9,80).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0x080c11}),0,-1.74);
  mesh(group,new T.RingGeometry(3.12,3.17,100).rotateX(-Math.PI/2),steel,0,.034);
  mesh(group,new T.RingGeometry(3.2,3.226,100).rotateX(-Math.PI/2),black,0,.026);
  for(let i=0;i<72;i++){
    const a=i/72*TAU;
    block(i%6===0?gold:grille,Math.sin(a)*3.04,.033,Math.cos(a)*3.04,i%6===0?.042:.019,.009,i%6===0?.135:.066,0,a);
  }
  // Fabricated roller shutter, concrete piers and the roof's old crane rails.
  block(wallMat,0,3.05,8.2,32,6.1,.36);block(wallMat,-10.8,3.05,0,.48,6.1,23);
  block(wallMat,9.3,3.05,0,.45,6.1,23);block(black,0,6.25,.1,31,.28,25);
  block(black,-2.52,2.39,7.94,7.2,4.8,.2);
  for(let i=0;i<39;i++)block(grille,-2.52,.13+i*.122,7.815,6.82,.057,.034);
  for(const x of [-6.07,.99]) {block(steel,x,2.39,7.73,.21,4.83,.23);block(gold,x,.37,7.56,.23,.64,.12);}
  for(let i=0;i<5;i++){
    const x=-10.55+i*4.9;
    block(black,x,3.04,7.66,.35,6.03,.69);block(steel,x,3.04,7.28,.48,6.03,.08);
    block(black,x,5.5,.2,.20,.51,18.2);
    block(steel,x,5.24,.2,.33,.075,18.3);
    block(black,0,5.64,7-i*3.65,21.8,.17,.24);
  }
  for(let i=0;i<8;i++){
    const z=6.9-i*1.72;
    block(steel,-10.47,2.19,z,.15,2.8,1.5);
    block(black,-10.35,2.19,z,.12,2.64,1.33);
    block(steel,-10.25,2.16,z,.1,.06,1.34);
  }
  for(let i=0;i<4;i++){
    const z=-5.8+i*3.58;
    block(black,-3.7,4.82,z,.5,.16,2.26);
    block(white,-3.7,4.715,z,.29,.031,2.08);
    block(black,3.8,4.82,z,.46,.16,2.26);
    block(blue,3.8,4.715,z,.28,.031,2.08);
  }
  for(let i=0;i<8;i++) {
    const x=-9.35+2.43*i;
    block(black,x,.08,6.75,1.94,.13,.36);
    for(let n=0;n<7;n++)block(grille,x-.7+n*.24,.16,6.75,.064,.018,.31);
  }
  for(let i=0;i<11;i++){
    const x=-8.7+1.48*i;
    block(grille,x,.03,4.55,1.21,.017,.036);
    block(gold,x,.032,4.61,1.21,.018,.02);
  }
  // Workshop cabinets, recessed work lamps and two distant industrial warning lights.
  for(let i=0;i<4;i++){
    const x=3.2+i*1.3;
    block(black,x,.73,7.06,1.21,1.46,.84);
    for(let n=0;n<5;n++) {const y=.22+n*.235;block(steel,x,y,6.591,.94,.018,.045);}
    block(grille,x,1.53,7.06,1.28,.095,.92);
  }
  block(blue,4.7,2.2,7.73,4.6,.042,.1);
  block(black,1.58,2.78,7.46,.22,.91,.12);block(red,1.58,2.82,7.37,.095,.69,.04);
  block(black,-6.58,2.78,7.45,.21,.91,.14);block(red,-6.58,2.82,7.36,.091,.69,.04);
  batches.forEach((items,mat)=>{
    const o=new T.InstancedMesh(box,mat,items.length);items.forEach((matrix,i)=>o.setMatrixAt(i,matrix));o.receiveShadow=true;group.add(o);
  });
  mesh(group,new T.PlaneGeometry(3.52,1.17),new T.MeshBasicMaterial({map:signTexture('garage'),color:0xa0a6a2}),4.62,3.56,7.69).rotation.y=Math.PI;
  // The building's far wall is seen from its -Z side.
  const key=areaSpot(group,[1.9,5.9,-2.63],[0,0,0],0xffe1c5,269,.7,true);
  areaSpot(group,[-4.1,4.8,.55],[0,.45,0],0xb6daff,227,.73);
  areaSpot(group,[1.8,3.4,4.3],[0,.45,.4],0xffa886,125,.81);
  group.add(new T.HemisphereLight(0xd5e0eb,0x60524a,.63));
  const spill=new T.PointLight(0x954739,38,8,1.8);spill.position.set(-4.9,2.6,5.9);group.add(spill);
  const shade=new T.MeshBasicMaterial({map:softTexture(false),transparent:true,color:0x010203,opacity:.82,depthWrite:false});
  const shadow=mesh(group,new T.PlaneGeometry(3.24,5.13).rotateX(-Math.PI/2),shade,0,.038,0);shadow.renderOrder=2;
  return {group,key,shadow};
}
function sky(scene){
  const g=new T.Group();scene.add(g);const geometry=new T.SphereGeometry(620,28,14);
  const material=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
    vertexShader:`varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 dir;void main(){vec3 d=normalize(dir);float h=clamp(d.y,0.,1.);
    float glow=pow(max(0.,1.-length(d-vec3(-.37,.19,-.91))*.68),7.);
    float cloud=sin(d.x*21.+sin(d.z*16.)*1.8+d.y*30.)*.5+.5;
    vec3 c=mix(vec3(.055,.068,.075),vec3(.004,.009,.022),pow(h,.5));
    c+=glow*vec3(.10,.091,.063)*(.44+.55*cloud);
    float moon=1.-smoothstep(.019,.024,length(d-normalize(vec3(-.37,.19,-.91))));
    c+=moon*vec3(.85,.80,.63)*(.78+.2*cloud);
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`});
  const dome=mesh(g,geometry,material);dome.frustumCulled=false;dome.renderOrder=-10;return g;
}
// Roof-mounted red and blue light bar. HDR colours make the bloom pass glow.
function addLightBar(handle) {
  const g=new T.Group(),geo=new T.BoxGeometry(1,1,1);
  const base=new T.MeshBasicMaterial({color:0x0a0c0f}),redM=new T.MeshBasicMaterial({color:new T.Color(3.6,.1,.07)}),blueM=new T.MeshBasicMaterial({color:new T.Color(.12,.55,3.8)});
  const part=(m,x,w)=>{const b=new T.Mesh(geo,m);b.scale.set(w,.1,.24);b.position.set(x,0,0);g.add(b);return b;};
  part(base,0,1.0).scale.y=.07;
  const red=part(redM,-.27,.4),blue=part(blueM,.27,.4);
  red.position.y=blue.position.y=.06;
  g.position.set(0,1.34,.12);handle.group.add(g);
  const dispose=handle.dispose;
  handle.dispose=()=>{geo.dispose();base.dispose();redM.dispose();blueM.dispose();dispose();};
  return {red,blue};
}
export class UndergroundWorld {
  constructor(canvas,{quality='medium',reducedMotion=false}={}) {
    this.canvas=canvas; this.mobile=!!(globalThis.matchMedia?.('(pointer: coarse)')?.matches)||(globalThis.navigator?.maxTouchPoints||0)>1; this.reducedMotion=!!reducedMotion;this.quality=String(quality).toLowerCase();
    this.renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance',stencil:false});
    this.renderer.outputColorSpace=T.SRGBColorSpace;this.renderer.toneMapping=T.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure=1.06;this.renderer.shadowMap.type=T.PCFSoftShadowMap;
    this.scene=new T.Scene();this.camera=new T.PerspectiveCamera(45,1,.11,760);
    this.mode='';this.car=null;this.mirror=null;this.actors=new Map();this.clock=0;this.garageClock=0;
    this.goal=V(0,0,0);this.look=V(0,0,0);this.aim=V(0,0,0);
    this.replayEnd=0;this.lastNear=0;this.lastCamera='';this.stress=0;this.slowFrames=0;this.fastFrames=0;this.goodTime=0;this.resizeW=0;this.resizeH=0;
    const env=new RoomEnvironment(this.renderer);
    // Attenuate the studio's white cards before baking. The unmodified showroom HDRI
    // floods black glass and dark asphalt with a daylight-strength reflection.
    env.traverse(node=>{
      if(node.isLight)node.intensity*=.055;
      if(node.isMesh&&node.material?.isMeshBasicMaterial)node.material.color.multiplyScalar(.075);
      if(node.isMesh&&node.material?.isMeshStandardMaterial)node.material.color.multiplyScalar(.34);
    });
    const pmrem=new T.PMREMGenerator(this.renderer);
    this.environment=pmrem.fromScene(env,.028);
    this.scene.environment=this.environment.texture;
    env.dispose();pmrem.dispose();
    this.composer=new EffectComposer(this.renderer);
    this.renderPass=new RenderPass(this.scene,this.camera);this.composer.addPass(this.renderPass);
    this.bloom=new UnrealBloomPass(new T.Vector2(320,180),.23,.45,.96);this.composer.addPass(this.bloom);
    this.output=new OutputPass();this.composer.addPass(this.output);
    this.setQuality(this.quality);
  }
  setReducedMotion(bool) {this.reducedMotion=!!bool;this.effects?.configure(this.quality,this.reducedMotion,this.stress);}
  setQuality(quality) {
    const q=String(quality||'medium').toLowerCase();
    this.quality=['low','medium','high'].includes(q)?q:'medium';
    this.stress=0;this.slowFrames=0;this.fastFrames=0;this.goodTime=0;this.applyBudget();
  }
  applyBudget() {
    this.renderer.shadowMap.enabled=this.quality!=='low'&&this.stress<2;
    if(this.moon)this.moon.castShadow=this.quality==='high'&&this.stress<2;
    for(const l of this.car?.group.userData.headlights||[])l.visible=this.stress<3;
    if(this.garage)this.garage.key.castShadow=this.renderer.shadowMap.enabled;
    this.road?.configure(this.quality,this.stress);
    this.effects?.configure(this.quality,this.reducedMotion,this.stress);
    this.resizeW=0;this.resize();
  }
  adapt(dt) {
    if((this.mode!=='race'&&this.mode!=='garage')||dt<=0)return;
    // Three consecutive severe stalls or sustained missed deadlines lower shading load.
    // 12 seconds AND 140 consecutive quick frames are needed to restore a level.
    const budget=this.resizeW<960&&this.resizeH<700?1/30:1/60;
    if(dt>budget*1.52){
      this.goodTime=0;this.fastFrames=0;this.slowFrames+=dt>.20?5:1;
      if(this.slowFrames>=15&&this.stress<4){this.stress++;this.slowFrames=0;this.applyBudget();}
    }else if(dt<=budget*1.07){
      this.slowFrames=Math.max(0,this.slowFrames-1);this.fastFrames++;this.goodTime+=dt;
      if(this.stress&&this.fastFrames>=140&&this.goodTime>=12){this.stress--;this.fastFrames=0;this.goodTime=0;this.applyBudget();}
    }else{this.fastFrames=0;this.goodTime=0;this.slowFrames=Math.max(0,this.slowFrames-1);}
  }
  resize(){
    const w=Math.max(1,this.canvas.clientWidth||this.canvas.width),h=Math.max(1,this.canvas.clientHeight||this.canvas.height);
    if(w===this.resizeW&&h===this.resizeH)return;
    this.resizeW=w;this.resizeH=h;this.camera.aspect=w/h;
    const dpr=window.devicePixelRatio||1,maxPixels=this.quality==='low'?430000:this.quality==='medium'?940000:this.mobile?1150000:2100000;
    const ratio=Math.min(dpr,this.quality==='high'?(this.mobile?1.25:1.65):this.quality==='medium'?1.12:.79,Math.sqrt(maxPixels/(w*h)))*[1,.82,.64,.46,.32][this.stress];
    this.renderer.setPixelRatio(ratio);this.renderer.setSize(w,h,false);
    if(this.quality!=='low'&&this.stress<3){this.composer.setPixelRatio(ratio);this.composer.setSize(w,h);}
    this.bloom.setSize(Math.max(64,w*ratio*(this.quality==='high'?(this.mobile?.45:.68):.38)),Math.max(48,h*ratio*(this.quality==='high'?(this.mobile?.45:.68):.38)));
    this.updateLens();
  }
  updateLens() {
    const w=this.resizeW||1,h=this.resizeH||1;
    if(this.mode==='garage'){
      const portrait=w/h<.95;
      this.camera.setViewOffset(w,h,portrait?0:-w*.161,portrait?h*.056:-h*.023,w,h);
    }else this.camera.clearViewOffset();
    this.camera.updateProjectionMatrix();
  }
  clearStage() {
    if(this.mirror){this.mirror.removeFromParent();this.mirror=null;}
    this.car?.dispose();this.car=null;
    this.actors.forEach(a=>a.handle.dispose());this.actors.clear();
    if(this.garage){disposeGroup(this.garage.group);this.garage=null;}
    if(this.road){this.road.dispose();this.road=null;}
    if(this.effects){this.effects.dispose();this.effects=null;}
    if(this.raceLights){disposeGroup(this.raceLights);this.raceLights=null;}
    if(this.sky){disposeGroup(this.sky);this.sky=null;}
    this.moon=null;this.mode='';this.renderer.renderLists.dispose();
  }
  setGarage(carId='coupe',paint='#733137'){
    if(this.mode==='garage'&&this.carId===carId) {this.car.setPaint(paint);this.paint=paint;return;}
    const rebuild=this.mode!=='garage';
    if(rebuild){
      this.clearStage();this.stress=0;this.slowFrames=0;this.fastFrames=0;this.goodTime=0;this.applyBudget();this.garage=makeGarage(this.scene);this.garage.key.castShadow=this.quality!=='low';
      this.scene.background=new T.Color(0x1d252b);this.scene.fog=new T.FogExp2(0x343a40,.038);
      this.renderer.toneMappingExposure=.89;this.garageClock=0;
    }else{
      this.mirror?.removeFromParent();this.mirror=null;this.car.dispose();
    }
    this.mode='garage';this.carId=carId;this.paint=paint;
    const handle=createCar(carId,paint,{detail:'high',lamps:false,allowModel:true});
    this.car=handle;this.garage.group.add(handle.group);handle.group.position.y=.045;
    const reflect=()=>{
      if(this.car!==handle||this.mode!=='garage')return;
      this.mirror?.removeFromParent();
      this.mirror=handle.group.clone(true);this.mirror.scale.y=-1;this.mirror.position.y=.01;
      this.mirror.traverse(n=>{n.castShadow=false;n.receiveShadow=false;});
      this.garage.group.add(this.mirror);
    };
    reflect();handle.ready?.then(reflect).catch(()=>{});
    this.camera.fov=34.4;this.updateLens();this.poseGarage(0);
  }
  poseGarage(dt){
    this.garageClock+=this.reducedMotion?0:dt;
    const t=this.garageClock,a=.76+Math.sin(t*.12)*.34;
    const asp=this.resizeW/Math.max(1,this.resizeH),r=asp<.95?12.6:asp<1.35?9.8:8.08;
    this.camera.position.set(Math.sin(a)*r,1.75+Math.cos(t*.097)*.14,-Math.cos(a)*r);
    this.camera.lookAt(0,.69,0);
    const turn=this.reducedMotion?0:Math.sin(t*.087)*.12;
    this.car.group.rotation.y=turn;this.garage.shadow.rotation.y=turn;
    if(this.mirror)this.mirror.rotation.y=turn;
  }
  setRace({seed=0,carId='coupe',paint='#733137',trackId='dockline'}={}) {
    this.clearStage();this.mode='race';this.slowFrames=0;this.fastFrames=0;this.goodTime=0;this.seed=seed;this.carId=carId;this.paint=paint;
    this.scene.background=new T.Color(0x293038);this.scene.fog=new T.FogExp2(0x374149,.0066);this.renderer.toneMappingExposure=.97;
    this.road=new NightRoad(this.scene,seed,this.quality,trackId);this.effects=new RaceEffects(this.scene);this.effects.configure(this.quality,this.reducedMotion,this.stress);this.road.configure(this.quality,this.stress);
    this.sky=sky(this.scene);
    const lg=new T.Group();this.raceLights=lg;this.scene.add(lg);
    lg.add(new T.HemisphereLight(0xbdd4e3,0x59504c,.73));
    this.moon=new T.DirectionalLight(0xc9dbed,1.16);lg.add(this.moon,this.moon.target);
    this.moon.castShadow=this.quality==='high'&&this.stress<2;this.moon.shadow.mapSize.set(1024,1024);
    Object.assign(this.moon.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:.5,far:83});
    this.moon.shadow.bias=-.00038;this.moon.shadow.normalBias=.027;
    this.car=createCar(carId,paint,{detail:'high',lamps:true,allowModel:true});
    this.scene.add(this.car.group);
    for(const l of this.car.group.userData.headlights||[])l.visible=this.stress<3;
    this.lastCamera='';this.prevSpeed=0;this.replayEnd=0;this.lastNear=0;
    this.camera.fov=59;this.updateLens();this.road.update(0,0);
  }
  place(handle,s,dt,isPlayer=false){
    const x=(s.x||0)+roadCenter(s.distance,this.seed),z=-s.distance;
    const group=handle.group;
    group.position.set(x,.025,z);group.rotation.y=-roadHeading(s.distance,this.seed)-(s.yaw||0);
    const brake=isPlayer?Math.max(s.brake||0,(this.prevSpeed-(s.speed||0))>2*dt?1:0):0;
    handle.update({dt,speed:s.speed||0,steer:s.steer||0,brake,roll:this.reducedMotion?0:s.roll||0,pitch:this.reducedMotion?0:s.pitch||0});
  }
  updateActors(s,dt) {
    const ghost=s.ghostFrame || (Number.isFinite(s.ghost?.distance)?s.ghost:null);
    const seen=new Set();
    this.road.beginVehicles();this.road.vehicle(s,false,true);
    const update=(a,id,isGhost=false)=>{
      if(!a)return;
      const gap=a.distance-s.distance;
      const limit=Math.max(100,(this.quality==='low'?170:this.quality==='high'?325:245)-this.stress*34);
      if(gap<-36||gap>limit)return;
      const detailLimit=(this.quality==='low'?49:this.quality==='high'?89:67)/(1+this.stress*.32);
      let store=this.actors.get(id);const distant=!isGhost && gap>detailLimit+(store?6:0);
      if(!isGhost)this.road.vehicle(a,distant);
      if(distant)return;
      seen.add(id);
      if(!store || store.carId!==a.carId) {
        store?.handle.dispose();
        const handle=createCar(a.carId||this.carId,a.paint|| (isGhost?'#9eb8bc':'#4e6068'),{detail:'low',ghost:isGhost,lamps:false,allowModel:false});
        this.scene.add(handle.group);store={handle,carId:a.carId,siren:a.police?addLightBar(handle):null};this.actors.set(id,store);
      }
      if(store.siren){const phase=Math.floor(this.clock*8+(a.distance||0)*.01)%2===0;store.siren.red.visible=phase;store.siren.blue.visible=!phase;}
      store.handle.group.visible=true;this.place(store.handle,a,dt);
    };
    for(const a of s.rivals||[])update(a,'r:'+a.id);
    for(const a of s.traffic||[])update(a,'t:'+a.id);
    for(const a of s.police||[])update(a,'p:'+a.id);
    if(ghost)update(ghost,'ghost',true);
    this.actors.forEach((v,k)=>{if(!seen.has(k)){v.handle.dispose();this.actors.delete(k);}});this.road.endVehicles();
  }
  poseRace(dt,s) {
    const pos=this.car.group.position,d=s.distance,seed=this.seed,h=roadHeading(d,seed),sh=Math.sin(h),ch=Math.cos(h);
    const near=Number(s.nearMissSerial)||Math.round(s.nearMiss||0);
    if(near>this.lastNear&&!this.reducedMotion)this.replayEnd=this.clock+1.02;
    this.lastNear=near;
    let mode=s.camera||'chase';
    if(mode==='cockpit')mode='hood';
    if(mode==='chase'&&this.clock<this.replayEnd)mode='replay';
    if(this.reducedMotion&&mode==='replay')mode='chase';
    const snap=mode!==this.lastCamera||dt===0||this.camera.position.distanceTo(pos)>40;
    const damp=snap?1:1-Math.exp(-dt*8.8);
    const speed=s.speed||0;
    if(mode==='hood'){
      this.goal.set(pos.x+sh*.74,1.07,pos.z-ch*.74);
      this.aim.set(roadCenter(d+15,seed)+(s.x||0),.76,-d-15);
    }else if(mode==='replay'){
      const side=s.x>1?-1:1;
      this.goal.set(pos.x+side*ch*3.4+sh*4.65,1.12,pos.z+side*sh*3.4-ch*4.65);
      this.aim.set(pos.x,.78,pos.z);
    }else{
      const intro=Math.min(1,(s.countdown||0)/3.2);
      const length=5.7+Math.min(1,speed/68)*.68+intro*3.4;
      this.goal.set(pos.x-sh*length-(s.yaw||0)*.8+intro*1.7*ch,2.18+Math.min(.38,speed*.0054)-intro*.72,pos.z+ch*length+intro*1.7*sh);
      this.aim.set(roadCenter(d+9.2,seed)+(s.x||0)*.88,1.04,pos.z-9.2);
    }
    if(!this.reducedMotion && (s.impact||0)>.012 && mode!=='hood'){
      const v=s.impact*.13;
      this.goal.x+=Math.sin(this.clock*58)*v;
      this.goal.y+=Math.cos(this.clock*82)*v*.58;
    }
    this.camera.position.lerp(this.goal,damp);
    // Follow the forward track immediately; smoothing world-space Z would add distance at high speed.
    this.camera.position.z=this.goal.z;this.look.lerp(this.aim,snap?1:1-Math.exp(-dt*11));
    this.look.z=this.aim.z;this.camera.lookAt(this.look);
    const fov=(mode==='hood'?64:mode==='replay'?48:59)+(this.reducedMotion?0:s.boost?8:Math.min(3,speed*.038));
    const next=mix(this.camera.fov,fov,snap?1:1-Math.exp(-dt*4.3));
    if(Math.abs(this.camera.fov-next)>.004){this.camera.fov=next;this.camera.updateProjectionMatrix();}
    this.lastCamera=mode;
  }
  render(dt,state=null) {
    this.adapt(Number(dt)||0);dt=clamp(Number(dt)||0,0,.12);this.clock+=dt;this.resize();
    if(this.mode==='garage'){this.poseGarage(dt);}
    else if(this.mode==='race'&&state) {
      this.road.update(state.distance,this.clock);this.place(this.car,state,dt,true);this.updateActors(state,dt);this.poseRace(dt,state);
      const p=this.car.group.position;
      this.moon.position.set(p.x-16,30,p.z-21);this.moon.target.position.set(p.x,0,p.z-4);
      this.sky.position.copy(this.camera.position);
      this.effects.update(dt,state,this.car.group,this.camera,this.resizeH*this.renderer.getPixelRatio());
      this.prevSpeed=state.speed||0;
    }
    if(this.quality==='low'||this.stress>=3)this.renderer.render(this.scene,this.camera);
    else this.composer.render(dt);
  }
  dispose(){
    this.clearStage();this.scene.environment=null;this.environment.dispose();
    this.bloom.dispose();this.renderPass.dispose();this.output.dispose();this.composer.dispose();this.renderer.dispose();
  }
}
