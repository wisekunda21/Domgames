import * as T from './three.module.js';
import {roadCenter,roadHeading} from './sim.js';
import {random,roadTextures,facadeTextures,concreteTexture,signTexture,softTexture,mesh,disposeGroup} from './world-art.js';

const SECTION=64;
const concrete=(color,roughness=.78)=>new T.MeshStandardMaterial({color,roughness});
const raw=(color)=>new T.MeshBasicMaterial({color});
const unit=new T.Object3D();

function strip(road,half,sub,material,height) {
  const count=sub+1, geo=new T.BufferGeometry(), p=new Float32Array(count*6),uv=new Float32Array(count*4);
  const ix=[];
  for(let i=0;i<count;i++) {
    uv.set([0,i*8/29,1,i*8/29],i*4);
    if(i<sub) {const k=i*2; ix.push(k,k+1,k+2,k+2,k+1,k+3);}
  }
  geo.setAttribute('position',new T.BufferAttribute(p,3).setUsage(T.DynamicDrawUsage));
  const normals=new Float32Array(count*6); for(let i=1;i<normals.length;i+=3) normals[i]=1;
  geo.setAttribute('normal',new T.BufferAttribute(normals,3)); geo.setAttribute('uv',new T.BufferAttribute(uv,2)); geo.setIndex(ix);
  const m=mesh(road.group,geo,material); m.receiveShadow=true;m.frustumCulled=false;
  return (start)=>{
    for(let i=0;i<count;i++) {
      const d=start+i*8,x=roadCenter(d,road.seed);
      p.set([x-half,height,-d,x+half,height,-d],i*6);
      uv[i*4+1]=uv[i*4+3]=d/29;
    }
    geo.attributes.position.needsUpdate=true; geo.attributes.uv.needsUpdate=true;
  };
}
function distantCarGeometry(){
  // A Low-polygon silhouette for traffic below a few dozen screen pixels.
  const stations=[[-2.15,.69,.48],[-1.87,.83,.66],[-.91,.9,.72],[-.36,.88,1.20],[.63,.85,1.23],[1.20,.88,.79],[2.09,.78,.69]];
  const p=[],colors=[],index=[];
  for(let i=0;i<stations.length;i++){
    const [z,r,h]=stations[i],roof=i===3||i===4;
    for(const [x,y,t] of [[-r,.17,.32],[-r,.59,.80],[-r*(roof?.72:.87),h,roof?.39:.97],[r*(roof?.72:.87),h,roof?.39:.97],[r,.59,.80],[r,.17,.32]]){
      p.push(x,y,z);colors.push(t,t,t);
    }
    if(!i)continue;
    for(let j=0;j<5;j++){const a=(i-1)*6+j,b=a+6;index.push(a,a+1,b,b,a+1,b+1);}
  }
  index.push(0,5,2,2,5,3,36,38,41,41,38,39);
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(index);g.computeVertexNormals();return g;
}
export class NightRoad {
  constructor(scene,seed,quality,trackId) {
    this.seed=seed;this.track=trackId||'dockline';this.offset=this.track==='dockline'?0:(Math.abs(seed)%7)+1;this.group=new T.Group();scene.add(this.group);this.quality=quality;this.section=NaN;this.batches=new Map();
    const box=new T.BoxGeometry(1,1,1), pole=new T.CylinderGeometry(.5,.5,1,7), broadleaf=new T.IcosahedronGeometry(.5,1);
    const batch=(name,geo,mat,n)=>{
      const m=new T.InstancedMesh(geo,mat,n);m.count=0;m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);
      this.group.add(m); this.batches.set(name,m);return m;
    };
    const tx=roadTextures();
    const wet=new T.MeshPhysicalMaterial({color:0xdddddf,map:tx.map,roughnessMap:tx.orm,metalnessMap:tx.orm,roughness:.92,metalness:.94,clearcoat:.53,clearcoatRoughness:.23,envMapIntensity:.65});
    this.road=strip(this,7.3,112,wet,0);
    const rough=concrete(0x53545a); const ctex=concreteTexture();ctex.repeat.set(5,1);rough.map=ctex;rough.roughness=.59;
    this.verge=strip(this,24,112,rough,-.07);
    const backMat=concrete(0x13171d); this.ground=mesh(this.group,new T.PlaneGeometry(2800,2800),backMat,0,-.16);this.ground.rotation.x=-Math.PI/2;
    for(let i=0;i<3;i++){
      const f=facadeTextures(310+i*45,i);
      const facade=new T.MeshStandardMaterial({map:f.map,emissiveMap:f.emissiveMap,emissive:0xffffff,emissiveIntensity:i===2?.84:1.46,roughness:.76,metalness:.07});
      // Keep the same metre-scale storey height on a warehouse and on an office tower.
      facade.onBeforeCompile=shader=>{
        shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
          vec3 buildingSize=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
          vec2 tileScale=vec2(abs(normal.x)>.5?buildingSize.z:buildingSize.x,buildingSize.y)/vec2(15.,${i===2?'33.':'51.'});
          vMapUv=uv*tileScale; vEmissiveMapUv=vMapUv;
          if(abs(normal.y)>.5){vMapUv=vec2(.003);vEmissiveMapUv=vec2(.003);}
        `);
      };
      facade.customProgramCacheKey=()=> 'metreFacade'+i;
      batch('facade'+i,box,facade,270);
    }
    batch('wall',box,concrete(0x545253),1000);
    batch('steel',box,new T.MeshStandardMaterial({color:0x434752,metalness:.67,roughness:.45}),1250);
    batch('pole',pole,new T.MeshStandardMaterial({color:0x62656b,roughness:.44,metalness:.7}),520);
    batch('wire',pole,concrete(0x15171c),380);
    batch('trunk',pole,concrete(0x2e2d29),180);batch('leaves',broadleaf,concrete(0x343b31),370);
    batch('lamp',box,raw(new T.Color(2.4,1.64,1.02)),480);
    batch('ice',box,raw(new T.Color(1.12,1.42,1.55)),380);
    batch('signal',box,raw(new T.Color(.93,.025,.012)),200);
    batch('stripe',box,concrete(0x918567),520);
    batch('advert',new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:signTexture('freight'),color:0xaeb5b3}),24);
    batch('board0',new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:signTexture('district',this.track),color:0xa3a097}),60);
    batch('board1',new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:signTexture('avenue',this.track),color:0xa3a097}),60);
    const spotTex=softTexture(true);
    const reflection=new T.MeshBasicMaterial({map:spotTex,color:0xd5a16e,opacity:.21,transparent:true,depthWrite:false,blending:T.AdditiveBlending});
    const flat=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);batch('wetLight',flat,reflection,200);
    batch('distantCar',distantCarGeometry(),new T.MeshStandardMaterial({color:0xffffff,roughness:.35,metalness:.36,vertexColors:true,side:T.DoubleSide}),42);
    batch('distantLamp',box,raw(new T.Color(2.9,.055,.019)),96);
    batch('roadShadow',flat,new T.MeshBasicMaterial({map:spotTex,color:0x020304,opacity:.84,transparent:true,depthWrite:false}),46);
    batch('tailPool',flat,new T.MeshBasicMaterial({map:spotTex,color:0xc32c19,opacity:.3,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),92);
    this.dynamicKeys=['distantCar','distantLamp','roadShadow','tailPool'];this.tint=new T.Color();
    const cone=new T.ConeGeometry(1,1,12,1,true);
    const cnv=document.createElement('canvas');cnv.width=8;cnv.height=96;
    const ctx=cnv.getContext('2d'),g=ctx.createLinearGradient(0,0,0,96);
    g.addColorStop(0,'#b8b8b8');g.addColorStop(.2,'#333333');g.addColorStop(.78,'#101010');g.addColorStop(1,'#000000');ctx.fillStyle=g;ctx.fillRect(0,0,8,96);
    const fade=new T.CanvasTexture(cnv);
    batch('shaft',cone,new T.MeshBasicMaterial({color:0xd9b38a,alphaMap:fade,opacity:.046,blending:T.AdditiveBlending,transparent:true,depthWrite:false,side:T.DoubleSide}),200);
    this.lights=Array.from({length:3},()=>{const l=new T.PointLight(0xffc48e,68,27,1.78);this.group.add(l);return l;});
    this.mist=[];
    const mistMap=softTexture(false);
    for(let i=0;i<6;i++){
      const m=new T.Sprite(new T.SpriteMaterial({map:mistMap,color:0x919a9b,opacity:.11,depthWrite:false,transparent:true,blending:T.AdditiveBlending}));
      this.group.add(m);this.mist.push(m);
    }
    this.configure(quality);
  }
  configure(quality,stress=0){
    this.quality=quality;this.stress=stress;this.section=NaN;
    this.lights.forEach((l,i)=>l.visible=i<Math.max(0,(quality==='high'?3:quality==='medium'?2:0)-stress));
    this.mist.forEach((m,i)=>m.visible=i<Math.max(0,(quality==='high'?6:quality==='medium'?3:0)-stress*2));
    this.batches.get('shaft').visible=quality!=='low'&&stress<2;
  }
  put(key,x,y,z,w,h,depth,ry=0,rx=0,rz=0) {
    const b=this.batches.get(key);
    if(b.count>=b.instanceMatrix.count) return;
    unit.position.set(x,y,z);unit.scale.set(w,h,depth);unit.rotation.set(rx,ry,rz,'YXZ');unit.updateMatrix();
    b.setMatrixAt(b.count++,unit.matrix);
  }
  wire(x0,y0,z0,x1,y1,z1) {
    const dx=x1-x0,dy=y1-y0,dz=z1-z0,len=Math.hypot(dx,dy,dz);
    const b=this.batches.get('wire');if(b.count>=b.instanceMatrix.count)return;
    unit.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);
    unit.quaternion.setFromUnitVectors(NightRoad.up,NightRoad.direction.set(dx,dy,dz).normalize());
    unit.scale.set(.036,len,.036);unit.updateMatrix();b.setMatrixAt(b.count++,unit.matrix);
  }
  lamp(d,side){
    const c=roadCenter(d,this.seed),x=c+side*8.9,z=-d;
    this.put('pole',x,3.95,z,.13,7.9,.13);
    this.put('steel',x-side*.9,7.97,z,2,.105,.12);
    this.put('steel',x-side*1.77,7.93,z,.55,.14,1.18);
    this.put('lamp',x-side*1.77,7.843,z,.43,.035,.94);
    this.put('shaft',x-side*1.84,4.31,z,2.18,6.94,2.4);
    this.put('wetLight',x-side*2.62,.023,z+.5,2.8,1,14);
  }
  sector(k){
    const start=k*SECTION, seed=Number(this.seed)||0, r=random((Math.imul(k,36187)^seed^39473)>>>0);
    const mode=(((k+this.offset)%9)+9)%9;
    for(let j=0;j<4;j++){
      const d=start+j*16,c=roadCenter(d,this.seed),a=-roadHeading(d,this.seed);
      for(const side of [-1,1]){
        const x=c+side*7.79;
        // Short concrete modules articulate the curve without opening gaps.
        this.put('wall',x,.37,-d,.57,.75,16.55,a);
        this.put('stripe',x-side*.297,.49,-d,.035,.10,2.5,a);
        this.put('steel',x+side*.19,.83,-d,.11,.11,16.6,a);
      }
      if(j%2===0) this.lamp(d,j===0?1:-1);
    }
    for(const side of [-1,1]){
      const n=this.stress>=2?2:this.quality==='low'?3:5;
      for(let i=0;i<n;i++){
        const d=start+(i+.18+r()*.54)*SECTION/n,wh=8+r()*10,dep=9+r()*12;
        const x=roadCenter(d,this.seed)+side*(18+wh/2+(i%2)*12+r()*9);
        const heightRange=this.track==='crown'?72:this.track==='foundry'?26:42;
        const h=6+r()*r()*heightRange;
        this.put('facade'+Math.floor(r()*3),x,h/2,-d,wh,h,dep);
        this.put('steel',x,h-.08,-d,wh+.45,.38,dep+.45);
        if(i%2===0){
          this.put('steel',x+1.2,h+.65,-d+1,wh*.34,1.3,dep*.34);
          if(h>18) this.put('signal',x+1.2,h+1.45,-d+1,.1,.23,.1);
        }
        if(i%2===1 || this.quality==='low'||this.stress>=2) continue;
        const farH=17+r()*58,farX=x+side*(21+r()*28),farW=12+r()*20;
        this.put('facade'+Math.floor(r()*3),farX,farH/2,-d-7,farW,farH,14+r()*12);
      }
      if(mode%3===1 && this.quality!=='low' && this.stress<3){
        const d=start+14,x=roadCenter(d,this.seed)+side*12;
        this.put('trunk',x,1.5,-d,.32,3,.3);
        this.put('leaves',x,3.08,-d,2.9,3.7,2.8);this.put('leaves',x+.64,3.55,-d-.26,2.6,2.7,2.3);
      }
      if(side<0){
        const d=start+26, px=roadCenter(d,this.seed)-14.4, nx=roadCenter(d+SECTION,this.seed)-14.4;
        this.put('pole',px,5.4,-d,.24,10.8,.24);this.put('steel',px,10.05,-d,2.5,.18,.22);
        for(const offset of [-.92,.92]){
          this.wire(px+offset,10.12,-d,(px+nx)/2+offset,8.83,-d-32);
          this.wire((px+nx)/2+offset,8.83,-d-32,nx+offset,10.12,-d-64);
        }
      }
    }
    const centre=roadCenter(start+33,this.seed),z=-(start+33);
    if((mode===1||mode===8)&&this.stress<3){
      const sd=mode===1?1:-1, x=centre+sd*12.8, y=4.72;
      this.put('steel',x-1.8,y*.5,z,.16,y,.15);this.put('steel',x+1.8,y*.5,z,.16,y,.15);
      this.put('steel',x,y,z,6.7,2.3,.16);this.put('advert',x,y,z+.11,6.53,2.18,1);
      this.put('lamp',x,y+1.25,z+.32,2.8,.031,.12);
    }
    if(this.track==='foundry'&&mode%3===0){
      for(let i=0;i<2;i++){
        const x=centre-19.5-i*4.9;
        this.put('pole',x,5.2,z-3,4.4,10.4,4.4);
        this.put('steel',x,10.4,z-3,2.4,.32,2.5);
        this.put('pole',x-3,10.5,z-8,1,21,1);this.put('signal',x-3,21.12,z-8,.21,.2,.21);
      }
    }
    if(mode===2 || mode===6 || (this.track==='viaduct'&&mode===3)){
      this.put('wall',centre,6.65,z,65,1.12,9);
      this.put('steel',centre,7.49,z+4.1,65,.65,.18);
      for(let j=-2;j<=2;j++)this.put('steel',centre,5.91,z+j*1.85,63,.62,.31);
      for(const s of [-1,1]){this.put('wall',centre+s*10.65,2.95,z,1.55,5.9,7);this.put('ice',centre+s*6.2,5.73,z+1,.22,.08,3);}
    } else if(mode===4){
      // Freight underpass with open bays between the side pillars.
      for(let i=0;i<4;i++){
        const d=start+i*13+9,c=roadCenter(d,this.seed),a=-roadHeading(d,this.seed);
        this.put('wall',c,6.0,-d,21.3,.75,13.8,a);
        for(const s of [-1,1]){
          this.put('wall',c+s*8.88,2.8,-d,1.12,5.6,1.45,a);
          this.put('ice',c+s*5.3,5.6,-d,.13,.075,3.84,a);
        }
      }
    } else if(mode===0 || mode===7){
      const cx=centre+1.2;
      this.put('steel',centre-8.68,3.4,z,.25,6.8,.25);this.put('steel',centre+8.68,3.4,z,.25,6.8,.25);
      this.put('steel',centre,6.7,z,17.62,.27,.32);this.put('steel',cx,6.85,z+.2,7.7,2.62,.18);
      this.put(mode===0?'board0':'board1',cx,6.85,z+.31,7.53,2.51,1);
    }
  }
  beginVehicles(){for(const key of this.dynamicKeys)this.batches.get(key).count=0;}
  vehicle(s,distant=false,player=false) {
    const x=roadCenter(s.distance,this.seed)+(s.x||0),z=-s.distance,a=-roadHeading(s.distance,this.seed)-(s.yaw||0),sn=Math.sin(a),cs=Math.cos(a);
    if(distant){
      this.put('distantCar',x,.02,z,1,1,1,a);
      const batch=this.batches.get('distantCar');
      if(batch.count)batch.setColorAt(batch.count-1,this.tint.set(s.paint||0x5a5755));
    }
    this.put('roadShadow',x,.034,z,2.75,1,5.35,a);
    for(const side of [-1,1]){
      const dx=side*.63;
      if(distant)this.put('distantLamp',x+dx*cs+sn*2.12,.61,z-dx*sn+2.12*cs,.47,.066,.045,a);
      if(player||this.stress<2)this.put('tailPool',x+dx*cs+sn*2.55,.037,z-dx*sn+2.55*cs,.55,1,2.45,a);
    }
  }
  endVehicles(){
    for(const key of this.dynamicKeys){
      const b=this.batches.get(key);b.instanceMatrix.needsUpdate=true;if(b.instanceColor)b.instanceColor.needsUpdate=true;
    }
  }
  update(distance,t){
    const k=Math.floor(distance/SECTION);
    if(k!==this.section){
      this.section=k; const first=k-2;
      this.batches.forEach(b=>b.count=0);
      const n=Math.max(5,(this.quality==='low'?8:this.quality==='high'?13:11)-this.stress*2);
      for(let j=first;j<first+n;j++)this.sector(j);
      this.road(first*SECTION);this.verge(first*SECTION);
      this.batches.forEach(b=>b.instanceMatrix.needsUpdate=true);
    }
    this.ground.position.set(roadCenter(distance,this.seed),-.16,-distance);
    const ix=Math.round(distance/32);
    for(let i=0;i<this.lights.length;i++){
      const line=ix+i,d=line*32,side=(line%2===0)?1:-1;
      this.lights[i].position.set(roadCenter(d,this.seed)+side*7.12,7.5,-d);
    }
    for(let i=0;i<this.mist.length;i++){
      const d=Math.floor((distance+i*23)/132)*132+102-i*23;
      this.mist[i].position.set(roadCenter(d,this.seed)+Math.sin(i*1.4+t*.055)*7,1.5,-d);
      this.mist[i].scale.set(26,2.75,1);
    }
  }
  dispose(){disposeGroup(this.group);}
  static up=new T.Vector3(0,1,0);
  static direction=new T.Vector3();
}
