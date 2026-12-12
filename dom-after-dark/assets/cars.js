// Original fictional cars for DOM Underground. All dimensions are in metres.
// Vehicles face -Z, use +Y up and rest on Y=0. The physics owns the outer group.
import * as THREE from './three.module.js';
import { GLTFLoader } from './GLTFLoader.js';

const v = (x,y,z) => new THREE.Vector3(x,y,z);
const clamp = THREE.MathUtils.clamp;
const TAU = Math.PI * 2;
const SPECS = {
  coupe: { length:4.48, width:1.91, wheel:.342, axes:[.185,.786], nose:.54, deck:.87, height:1.29,
    cabin:[.325,.468,.605,.827], roof:.68, waist:.845, arch:.055, spokes:9 },
  hatch: { length:4.00, width:1.81, wheel:.320, axes:[.195,.800], nose:.60, deck:.88, height:1.44,
    cabin:[.255,.408,.753,.916], roof:.74, waist:.88, arch:.047, spokes:6 },
  muscle: { length:4.87, width:1.99, wheel:.355, axes:[.186,.787], nose:.72, deck:.94, height:1.36,
    cabin:[.389,.490,.645,.818], roof:.70, waist:.87, arch:.059, spokes:5 },
  supercar: { length:4.64, width:2.025, wheel:.356, axes:[.197,.784], nose:.405, deck:.85, height:1.15,
    cabin:[.247,.407,.554,.748], roof:.595, waist:.78, arch:.059, spokes:10 }
};
function interpolate(stops, t) {
  for(let i=1;i<stops.length;i++) {
    if(t <= stops[i][0]) {
      const [x,a]=stops[i-1], [y,b]=stops[i];
      return THREE.MathUtils.lerp(a,b,clamp((t-x)/(y-x),0,1));
    }
  }
  return stops.at(-1)[1];
}
function halfWidth(s,t) {
  return s.width*.5*interpolate([[0,.82],[.034,.946],[.103,.994],[.195,1],[.32,.98],[.51,.968],[.68,.986],[.79,1],[.895,.993],[.975,.939],[1,.849]],t);
}
function crown(s,t) {
  return interpolate([[0,s.nose],[.044,s.nose+.079],[.20,Math.max(s.wheel*2+.125,s.nose+.13)],[s.cabin[0],s.waist+.042],[.53,s.waist+.038],[.76,Math.max(s.deck,s.wheel*2+.13)],[.93,s.deck],[1,s.deck-.06]],t);
}
function sideFloor(s,t) {
  const end=interpolate([[0,.30],[.075,.159],[.898,.16],[1,.31]],t);
  const dst = Math.min(...s.axes.map(a=>Math.abs((t-a)*s.length)));
  const r=s.wheel+s.arch;
  if(dst>r+.048) return end;
  if(dst>r) return THREE.MathUtils.lerp(s.wheel,end,(dst-r)/.048);
  return s.wheel+Math.sqrt(Math.max(0,r*r-dst*dst));
}
const longitudinal=(s,t)=>(t-.5)*s.length;
function solid(name,color,roughness=.4,metalness=.0,extra={}) {
  const mat=new THREE.MeshPhysicalMaterial({color,roughness,metalness,...extra});
  mat.name=name; return mat;
}
function paintMaterials(color,high,ghost) {
  if(ghost) {
    const ghostMat=new THREE.MeshBasicMaterial({color:0xbad6e2,transparent:true,opacity:.20,depthWrite:false});
    return Object.fromEntries(['paint','trim','brushed','alloy','rotor','glass','rubber','black','light','red','interior','plate','caliper'].map(k=>[k,ghostMat]));
  }
  const m={
    paint:solid('BodyPaint',color,.235,.65,{clearcoat:1,clearcoatRoughness:.14,envMapIntensity:1.32}),
    trim:solid('SatinGraphite',0x23252a,.32,.53),
    brushed:solid('MachinedHighlight',0xb6bcc0,.23,.89),
    alloy:solid('WheelAlloy',0x81878b,.255,.88),
    rotor:solid('BrakeDisc',0x666963,.44,.63),
    glass:solid('SmokedGlass',0x54616b,.10,.37,{clearcoat:1,clearcoatRoughness:.04,transparent:high,opacity:high?.83:1,envMapIntensity:1.55,side:THREE.DoubleSide,depthWrite:!high}),
    rubber:solid('TyreRubber',0x202124,.86,.03),
    black:solid('AirIntake',0x0d1014,.51,.15,{side:THREE.DoubleSide}),
    light:solid('HeadlightLens',0xdeebf2,.16,.28,{emissive:0xbacddf,emissiveIntensity:2.65}),
    red:solid('RearLens',0x85171c,.23,.25,{emissive:0xed171b,emissiveIntensity:1.55}),
    interior:solid('Upholstery',0x252529,.78,.03),
    plate:solid('FictionalPlate',0xc2bfb2,.45,.26),
    caliper:solid('BrakeCaliper',0xa05a36,.4,.43),
  };
  if(high) {
    const size=64, data=new Uint8Array(size*size*4);
    let n=327;
    for(let y=0;y<size;y++) for(let x=0;x<size;x++){
      n=(1664525*n+1013904223)>>>0;
      const raised=((x+Math.floor(y*.52))%13<2 || (x-Math.floor(y*.43)+128)%19<2);
      const val=(raised?150:221)+(n>>>29);
      data.set([val,val,val,255],(y*size+x)*4);
    }
    const tex=new THREE.DataTexture(data,size,size,THREE.RGBAFormat);
    tex.wrapS=tex.wrapT=THREE.RepeatWrapping; tex.repeat.set(2,5);
    tex.minFilter=THREE.LinearFilter;tex.magFilter=THREE.LinearFilter;tex.needsUpdate=true;
    m.rubber.roughnessMap=tex;
  }
  return m;
}

// The station mesh shares longitudinal normals. Hard panel breaks use separate surfaces.
function surface(rows,flip=false) {
  const vertices=[], uv=[], indices=[];
  const cols=rows[0].length;
  rows.forEach((row,i)=>row.forEach((p,j)=>{
    vertices.push(p.x,p.y,p.z);uv.push(j/(cols-1),i/(rows.length-1));
    if(i && j) {
      const a=(i-1)*cols+j-1,b=a+1,c=i*cols+j-1,d=c+1;
      if(flip) indices.push(a,b,c,b,d,c);else indices.push(a,c,b,b,c,d);
    }
  }));
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setIndex(indices);g.computeVertexNormals();
  // Keep the UV seam for texturing but join its shading normals on closed rings.
  if(rows[0][0].distanceToSquared(rows[0][cols-1])<1e-9){
    const normals=g.attributes.normal, n=v(0,0,0), end=v(0,0,0);
    rows.forEach((_,i)=>{
      const first=i*cols,last=first+cols-1;
      n.fromBufferAttribute(normals,first).add(end.fromBufferAttribute(normals,last)).normalize();
      normals.setXYZ(first,n.x,n.y,n.z);normals.setXYZ(last,n.x,n.y,n.z);
    });
  }
  return g;
}
function endCap(row,front,smooth=false) {
  const center=row.reduce((a,p)=>a.add(p),v(0,0,0)).multiplyScalar(1/row.length);
  const width=Math.max(...row.map(p=>Math.abs(p.x)))||1;
  const pos=[],uv=[],norm=[];
  for(let i=0;i<row.length-1;i++) {
    const tri=front?[center,row[i],row[i+1]]:[center,row[i+1],row[i]];
    tri.forEach(p=>{
      pos.push(p.x,p.y,p.z);uv.push(p.x,p.y);
      if(smooth){
        const x=p.x/width, n=v(.35*x*Math.abs(x),.035,front?-1:1).normalize();
        norm.push(n.x,n.y,n.z);
      }
    });
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  if(smooth)g.setAttribute('normal',new THREE.Float32BufferAttribute(norm,3));
  else g.computeVertexNormals();
  return g;
}
class Parts {
  constructor(){this.bins=new Map();}
  add(geom,mat,pos=null,scale=null,rot=null) {
    if(scale) geom.scale(...scale);
    if(rot) {geom.rotateX(rot[0]);geom.rotateY(rot[1]);geom.rotateZ(rot[2]);}
    if(pos) geom.translate(...pos);
    if(!this.bins.has(mat))this.bins.set(mat,[]);
    this.bins.get(mat).push(geom);
  }
  box(mat,pos,size,rot=null){this.add(new THREE.BoxGeometry(...size),mat,pos,null,rot);}
  orb(mat,pos,size){this.add(new THREE.SphereGeometry(1,12,8),mat,pos,size);}
  pipe(mat,points,radius=.012,steps=18,radial=5) {
    const p=points.map(a=>Array.isArray(a)?v(...a):a);
    this.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p,false,'centripetal'),steps,radius,radial,false),mat);
  }
  finish(group,shadow=true){
    for(const [mat,geoms] of this.bins){
      const sizes=geoms.map(g=>g.attributes.position.count);
      const total=sizes.reduce((a,b)=>a+b,0);
      const pos=new Float32Array(total*3),norm=new Float32Array(total*3),uv=new Float32Array(total*2),idx=[];
      let offset=0;
      for(const g of geoms){
        pos.set(g.attributes.position.array,offset*3);
        norm.set(g.attributes.normal.array,offset*3);
        if(g.attributes.uv)uv.set(g.attributes.uv.array,offset*2);
        const count=g.attributes.position.count;
        if(g.index){for(const j of g.index.array)idx.push(j+offset);}
        else{for(let i=0;i<count;i++)idx.push(i+offset);}
        offset+=count;g.dispose();
      }
      const merged=new THREE.BufferGeometry();
      merged.setAttribute('position',new THREE.BufferAttribute(pos,3));merged.setAttribute('normal',new THREE.BufferAttribute(norm,3));merged.setAttribute('uv',new THREE.BufferAttribute(uv,2));merged.setIndex(idx);merged.computeBoundingSphere();
      const mesh=new THREE.Mesh(merged,mat);mesh.name=mat.name;mesh.castShadow=shadow&&!mat.transparent;mesh.receiveShadow=!mat.transparent;
      group.add(mesh);
    }
    this.bins.clear();
  }
}

function bodyStations(s){
  const times=Array.from({length:42},(_,i)=>i/41);
  for(const a of s.axes) {
    const r=(s.wheel+s.arch)/s.length;
    for(let i=0;i<=22;i++)times.push(a+r*Math.cos(i*Math.PI/22));
    times.push(a-r-.048/s.length,a+r+.048/s.length);
  }
  return [...new Set(times.filter(t=>t>=0&&t<=1).map(t=>Number(t.toFixed(5))))].sort((a,b)=>a-b);
}
function bodySkin(s,t) {
  const w=halfWidth(s,t),y=crown(s,t),floor=sideFloor(s,t);
  const k=clamp((floor-.28)/.46,0,1),z=longitudinal(s,t);
  const nearEnd=Math.exp(-t*32)*.125-Math.exp((t-1)*32)*.106;
  // The wheelhouse rises through the side skirt and exposes a real curved opening.
  const half=[[0,y],[.34,y+.014],[.64,y+.024],[.79,y+.028],[.905,y+.026],
    [.967,y+.014],[.994,y-.008],[1.002,y-.031],[1.003,THREE.MathUtils.lerp(y-.040,floor+.025,.48)],
    [.984+k*.018,floor+.026],[.98+k*.020,floor],[.913,floor-.001],[.77,floor+.006],[.5,.213],[0,.213]];
  const ring=half.concat(half.slice(1,-1).reverse().map(([x,h])=>[-x,h]),[half[0]]);
  return ring.map(([x,h])=>v(x*w,h,z+nearEnd*Math.pow(Math.abs(x),3)));
}
function sidePt(s,sign,t,y,extra=.012){
  return v(sign*(halfWidth(s,t)+extra),y,longitudinal(s,t));
}
function addShell(p,s,m,high){
  const rows=bodyStations(s).map(t=>bodySkin(s,t));
  p.add(surface(rows),m.paint);p.add(endCap(rows[0],true,true),m.paint);p.add(endCap(rows.at(-1),false,true),m.paint);
  for(const side of [-1,1]){
    for(const axle of s.axes) {
      const r=s.wheel+s.arch;
      const lip=Array.from({length:23},(_,i)=>{
        const a=Math.PI*i/22, t=axle+Math.cos(a)*r/s.length;
        return sidePt(s,side,t,s.wheel+Math.sin(a)*r+.006,.001);
      });
      if(high) p.pipe(m.trim,lip,.009,30,5);
      const tunnel=lip.map(a=>[a.clone().add(v(-side*.014,-.013,0)),a.clone().add(v(-side*.216,-.013,0))]);
      p.add(surface(tunnel,side===1),m.black);
    }
    const skirtRows=[s.axes[0]+(s.wheel+s.arch+.055)/s.length,.42,.61,s.axes[1]-(s.wheel+s.arch+.055)/s.length].map((t,i)=>{
      const w=halfWidth(s,t),e=i===0||i===3?.012:.05;
      return [v(side*(w-.026),.235,longitudinal(s,t)),v(side*(w+e),.175,longitudinal(s,t)),v(side*(w+.012),.138,longitudinal(s,t))];
    });
    p.add(surface(skirtRows,side<0),m.trim);
  }
}
function cabinSection(s,t) {
  const [a,b,c,d]=s.cabin;
  const h=interpolate([[a,s.waist+.045],[a+(b-a)*.54,s.waist+(s.height-s.waist)*.56],[b,s.height-.022],[(b+c)*.5,s.height],[c,s.height-.025],[c+(d-c)*.50,s.waist+(s.height-s.waist)*.65],[d,s.deck+.014]],t);
  const wi=interpolate([[a,.85],[b,s.roof],[c,s.roof*.99],[d,.84]],t)*s.width/2;
  const ybase=interpolate([[a,s.waist+.041],[b,s.waist+.057],[c,s.waist+.07],[d,s.deck+.015]],t);
  const baseW=interpolate([[a,.85],[b,.909],[c,.913],[d,.84]],t)*s.width/2;
  const lift=.020*Math.sin(Math.PI*clamp((t-a)/(d-a),0,1));
  return {h,wi,ybase,baseW,z:longitudinal(s,t),lift};
}
function canopy(s,t,x) {
  const a=cabinSection(s,t);
  return v(a.wi*x,a.h+(1-x*x)*(.023+a.lift),a.z);
}
function sideGlass(s,t,side,fraction=1) {
  const c=cabinSection(s,t);
  return v(side*THREE.MathUtils.lerp(c.baseW,c.wi,fraction), THREE.MathUtils.lerp(c.ybase,c.h,fraction),c.z);
}
function cabin(p,s,m,high,id) {
  const [a,b,c,d]=s.cabin;
  const ranges=[[a,b,m.glass],[b,c,m.paint],[c,d,m.glass]];
  for(const [from,to,mat] of ranges){
    const rows=Array.from({length:7},(_,i)=>Array.from({length:13},(_,j)=>canopy(s,THREE.MathUtils.lerp(from,to,i/6),j/6-1)));
    p.add(surface(rows),mat);
  }
  for(const side of [-1,1]){
    const positions=[a,(a+b)*.5,b,(b+c)*.5,c,(c+d)*.5,d];
    p.add(surface(positions.map(t=>[sideGlass(s,t,side,1),sideGlass(s,t,side,0)]),side<0),m.glass);
    p.pipe(m.paint,[a,(a+b)*.5,b].map(t=>canopy(s,t,side)),high?.025:.034,15,6);
    p.pipe(m.paint,[b,(b+c)*.5,c].map(t=>canopy(s,t,side)),.027,10,6);
    const pillar=[c,c+(d-c)*.31,c+(d-c)*.64,d].map((t,i)=>{
      const t2=Math.min(d,t+(.010+.014*i));
      return [canopy(s,t,side),sideGlass(s,t2,side,i===0?.56:0)];
    });
    p.add(surface(pillar,side<0),m.paint);
    if(high){
      const mid=id==='hatch'? .543:b+(c-b)*.70;
      p.add(surface([[sideGlass(s,mid,side,1),sideGlass(s,mid-.008,side,0)],
        [sideGlass(s,mid+.020,side,1),sideGlass(s,mid+.013,side,0)]],side<0),m.trim);
      p.pipe(m.brushed,positions.map(t=>sideGlass(s,t,side,0)),.007,24,4);
      p.pipe(m.trim,[sideGlass(s,a+.044,side,.10),sidePt(s,side,a+.057,s.waist+.115,.049),sidePt(s,side,a+.057,s.waist+.135,.087)],.022,8);
      const mr=sidePt(s,side,a+.05,s.waist+.15,.105);
      p.orb(m.paint,mr.toArray(),[.089,.048,.106]);
      p.orb(m.brushed,[mr.x,mr.y+.002,mr.z+.045],[.076,.033,.061]);
    }
  }
  const roofEdge=t=>Array.from({length:11},(_,i)=>canopy(s,t,i/5-1));
  if(high){
    p.pipe(m.trim,roofEdge(a),.013,18,5);p.pipe(m.trim,roofEdge(d),.013,18,5);
    // Recessed dashboard, seat bolsters, headrests and steering rim are visible through the glazing.
    p.box(m.interior,[0,s.waist-.035,longitudinal(s,a+.043)],[s.width*.77,.12,.27]);
    for(const side of [-1,1]){
      const x=s.width*.205*side, z=longitudinal(s,(b+c)*.49);
      p.orb(m.interior,[x,s.waist-.041,z+.09],[s.width*.143,.102,.238]);
      p.orb(m.interior,[x,s.waist+.095,z+.18],[s.width*.119,.193,.083]);
      p.orb(m.interior,[x,s.waist+.235,z+.204],[.113,.093,.065]);
    }
    p.add(new THREE.TorusGeometry(.142,.014,6,24),m.trim,[-s.width*.22,s.waist+.055,longitudinal(s,a+.100)],null,[-.22,0,0]);
  }
}
function nosePanel(s,side,coords,rear=false) {
  // Coordinates are fractional half-width, height and local depth.
  const z=(rear?1:-1)*s.length*.5;
  return coords.map(([x,y,depth])=>v(x*side*s.width*.5,y,z+(rear?-1:1)*(depth+.107*Math.pow(Math.abs(x),3))));
}
function panel(p,m,rows,flip=false){p.add(surface(rows,flip),m);}
function fascia(p,s,m,id,high) {
  const f=-s.length*.5,r=s.length*.5, nose=s.nose,tail=s.deck-.06;
  const using=(side,coords,rear=false)=>nosePanel(s,side,coords,rear);
  for(const side of [-1,1]){
    const lightTop=id==='supercar'?nose+.074:nose+.020;
    const strip=(r0,r1,y0,y1,depth,h,rear=false,material=m.light)=>{
      const up=using(side,[[r0,y0+h,depth],[r1,y1+h,depth+(r1-r0)*.07]],rear);
      const low=using(side,[[r0,y0-h,depth],[r1,y1-h,depth+(r1-r0)*.07]],rear);
      panel(p,material,[up,low],rear?side<0:side>0);
    };
    strip(.41,.91,lightTop-.05,lightTop+.012,-.028,.044,false,m.black);
    if(id==='muscle') {
      for(const x of [.53,.76]){
        const pos=using(side,[[x,lightTop-.013,-.034]])[0];
        p.add(new THREE.TorusGeometry(.049,.010,6,20),m.light,pos.toArray());
        p.orb(m.brushed,pos.toArray(),[.035,.035,.012]);
      }
    } else {
      const start=id==='supercar'?.62:.43;
      strip(start,.89,lightTop-.028,lightTop+.024,-.036,id==='hatch'?.012:.008);
      if(high) {
        const q=using(side,[[.76,lightTop-.016,-.039]])[0];
        p.orb(m.light,q.toArray(),[.039,.025,.015]);
        const line=using(side,[[.889,lightTop+.024,-.003],[.921,lightTop+.045,.070],[.949,lightTop+.075,.175]]);
        p.pipe(m.light,line,.009,8,5);
      }
    }
    // Lower intake, layered front splitter and side brake cooling duct.
    const opening=[using(side,[[.005,.47,-.022],[.51,.456,-.018]]),using(side,[[.005,.277,-.024],[.405,.276,-.025]])];
    if(id==='supercar')opening[0].forEach(k=>k.y-=.075);
    panel(p,m.black,opening,side>0);
    panel(p,m.black,[using(side,[[.61,.435,-.019],[.873,.436,-.027]]),using(side,[[.575,.288,-.017],[.811,.289,-.026]])],side>0);
    for(let j=0;j<(high?3:1);j++){
      const y=.303+j*.035;
      strip(.04,.403,y,y+.003,-.032,.005,false,m.trim);
      if(high)strip(.634,.796,y+.013,y+.02,-.031,.004,false,m.trim);
    }
    const splitter=[using(side,[[.0,.258,-.105],[.77,.257,-.092],[.918,.275,-.016]]),using(side,[[.0,.235,-.093],[.77,.233,-.078],[.916,.250,-.003]])];
    panel(p,m.trim,splitter,side>0);
    // Smoked rear light housings with individually shaped LED tracks.
    strip(.31,.923,tail-.128,tail-.085,-.033,.048,true,m.black);
    if(id==='muscle'){
      [.49,.62,.75].forEach(x=>strip(x,x+.048,tail-.115,tail-.091,-.041,.030,true,m.red));
    }else{
      strip(id==='supercar'?.078:.36,.898,tail-.114,tail-.073,-.041,.011,true,m.red);
      if(high)strip(.58,.891,tail-.153,tail-.115,-.040,.005,true,m.red);
    }
    const ext=using(side,[[.893,tail-.072,-.005],[.932,tail-.071,.063],[.962,tail-.068,.156]],true);
    p.pipe(m.red,ext,.011,9,5);
    const diffuser=[using(side,[[0,.356,-.023],[.64,.367,-.018],[.857,.388,-.018]],true),
      using(side,[[0,.261,-.071],[.64,.264,-.081],[.819,.276,-.019]],true)];
    panel(p,m.trim,diffuser,side<0);
    if(high){
      const ex=using(side,[[.662,.328,-.067]],true)[0];
      p.add(new THREE.TorusGeometry(.047,.010,6,18),m.brushed,ex.toArray(),[1.24,.82,1]);
      p.orb(m.black,[ex.x,ex.y,ex.z-.002],[.051,.032,.008]);
      for(const x of [.184,.37])p.box(m.trim,[side*x*s.width*.5,.215,r-.01],[.024,.109,.26],[.12,0,0]);
    }
    const seam=(points,radius=.0055)=>p.pipe(m.black,points,radius,24,4);
    if(high){
      const [a,b,c,d]=s.cabin;
      const dBack=id==='hatch'?.636:Math.min(d-.045,s.axes[1]-.041);
      const door=[[a+.041,s.waist-.012],[a+.032,.68],[a+.038,.43],[a+.071,.327],[dBack-.088,.328],[dBack-.030,.398],[dBack-.002,.565],[dBack,s.waist+.008]];
      seam(door.map(([t,y])=>sidePt(s,side,t,y,-.001)));
      p.box(m.trim,sidePt(s,side,dBack-.047,s.waist-.065,.005).toArray(),[.013,.024,.129]);
      for(const ahead of [true,false]){
        const start=ahead?.070:d+.011, end=ahead?a-.023:.965;
        if(end<=start)continue;
        const line=Array.from({length:13},(_,i)=>{
          const t=THREE.MathUtils.lerp(start,end,i/12), w=halfWidth(s,t);
          const rel=ahead?.48+.17*(i/12):.70-.057*(i/12);
          return v(side*w*rel,crown(s,t)+.026,longitudinal(s,t));
        });
        seam(line,.005);
      }
      if(id==='supercar'){
        const intake=[[.596,.591],[.668,.642],[.706,.696],[.67,.421],[.621,.351]];
        const row=intake.map(([t,y])=>sidePt(s,side,t,y,.001));
        p.add(endCap([...row,row[0]],side<0),m.black);
      }
    }
  }
  if(id==='hatch'){
    p.box(m.paint,[0,s.height-.063,longitudinal(s,s.cabin[2]+.029)],[s.width*.72,.039,.206],[-.12,0,0]);
  } else if(id==='supercar') {
    p.box(m.trim,[0,s.deck+.147,longitudinal(s,.937)],[s.width*.89,.039,.208],[.057,0,0]);
    for(const side of [-1,1])p.box(m.trim,[side*.559,s.deck+.064,longitudinal(s,.932)],[.031,.161,.105],[-.18,0,0]);
    if(high)for(let i=0;i<7;i++)p.box(m.trim,[0,s.deck+.018,longitudinal(s,.755+i*.0156)],[.76,.023,.038],[-.2,0,0]);
  } else {
    const low=s.deck+.035, wingWidth=s.width*(id==='muscle'?.862:.806);
    const rows=[-.5,-.30,0,.30,.5].map(x=>[v(x*wingWidth,low-.031*Math.abs(x),r-.275),v(x*wingWidth,low+.038-.039*Math.abs(x),r-.118),v(x*wingWidth,low+.019-.039*Math.abs(x),r-.103)]);
    panel(p,m.paint,rows,true);
  }
  // Sculpted bumper surface wraps inward toward the lamps and troughs around the plate.
  const bumper=[[-.167,.013],[-.207,.031],[-.245,.065],[-.291,.089],[-.345,.074],[-.406,.033]].map(([y,b])=>
    Array.from({length:25},(_,i)=>{
      const u=(i-12)/12,edge=Math.abs(u),half=s.width*.464;
      const taper=1-Math.pow(edge,4);
      const recess=Math.exp(-Math.pow(u*2.18,4))*.030;
      return v(u*half,tail+y+Math.pow(edge,2)*.025,r-.112*Math.pow(edge*.928,3)+(b-recess)*taper);
    }));
  panel(p,m.paint,bumper);
  // Splitter top returns to the valance so the leading edge reads as a solid part.
  const frontLip=[-.096,.028].map((depth,j)=>Array.from({length:23},(_,i)=>{
    const x=(i-11)/11;
    return v(x*s.width*.448,.255+.025*Math.pow(Math.abs(x),3)+j*.011,f+depth+.105*Math.pow(Math.abs(x),3));
  }));
  panel(p,m.trim,frontLip);
  // Original geometric maker's emblem and fictional plate.
  if(high){
    p.pipe(m.brushed,[[-.044,nose-.011,f-.018],[0,nose-.041,f-.021],[.044,nose-.011,f-.018]],.007,5);
    p.box(m.trim,[0,tail-.209,r+.080],[.369,.116,.014]);
    const face=new THREE.PlaneGeometry(.345,.095);
    const canvas=document.createElement('canvas');
    canvas.width=256;canvas.height=72;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='#292b30';ctx.fillRect(0,0,256,72);
    ctx.strokeStyle='#a7a493';ctx.lineWidth=2;ctx.strokeRect(4,4,248,64);
    ctx.fillStyle='#bd914b';ctx.fillRect(12,14,5,44);
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#e0ddd1';
    ctx.font='600 34px sans-serif';ctx.fillText('DOM  //  0'+(Object.keys(SPECS).indexOf(id)+1),140,40);
    const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;
    m.plate.map=tex;m.plate.color.set(0xffffff);m.plate.roughness=.49;
    p.add(face,m.plate,[0,tail-.209,r+.089]);
  }
}
function tyre(s,m,high,side) {
  const p=new Parts(),grp=new THREE.Group();
  const r=s.wheel, w=s.width*.121, sideX=w*.5;
  const profile=[[.67,-.46],[.76,-.51],[.895,-.49],[.981,-.391],[1,-.24],[1,.24],[.981,.391],[.895,.49],[.75,.51],[.65,.46]];
  const radial=high?40:16;
  p.add(surface(profile.map(([radius,x])=>Array.from({length:radial+1},(_,i)=>{
    const a=i*TAU/radial;
    return v(x*w,Math.cos(a)*r*radius,Math.sin(a)*r*radius);
  })),true),m.rubber);
  const cap=(mat,x,radius,len,seg=radial)=>p.add(new THREE.CylinderGeometry(radius,radius,len,seg),mat,[x,0,0],null,[0,0,-Math.PI/2]);
  const rimRadius=r*.719;
  cap(m.black,side*(sideX-.048),rimRadius,.035);
  if(high)cap(m.rotor,side*(sideX-.038),r*.586,.027);
  const ring=(mat,x,radius,thick)=>p.add(new THREE.TorusGeometry(radius,thick,high?6:4,radial),mat,[side*x,0,0],null,[0,Math.PI/2,0]);
  ring(m.alloy,sideX-.001,rimRadius,.014);
  if(high){ring(m.brushed,sideX+.003,rimRadius+.009,.004);ring(m.rubber,sideX+.001,r*.814,.004);}
  for(let i=0;i<s.spokes;i++){
    const a=TAU*i/s.spokes+(side<0?.1:0), pair=high&&s.spokes>=9?2:1;
    for(let branch=0;branch<pair;branch++){
      const delta=(branch===0?-.029:.084), tipAngle=a+delta*.43+(branch?.175:.048);
      const spokePoint=(radius,angle,x)=>v(side*x,radius*Math.cos(angle),radius*Math.sin(angle));
      const inner=.10, outer=pair===1?.082:.040;
      const bottom=[spokePoint(r*.199,a-inner,sideX+.004),spokePoint(r*.199,a+inner,sideX+.004)];
      const mid=[spokePoint(r*.45,a+delta-.070,sideX-.003),spokePoint(r*.45,a+delta+.070,sideX-.003)];
      const top=[spokePoint(r*.70,tipAngle-outer,sideX+.005),spokePoint(r*.70,tipAngle+outer,sideX+.005)];
      panel(p,m.alloy,[bottom,mid,top],side<0);
    }
    if(high&&i%2===0){
      const a2=a+.063;const x=side*(sideX-.021);
      p.box(m.black,[x,r*.514*Math.cos(a2),r*.514*Math.sin(a2)],[.003,.012,.011]);
    }
  }
  cap(m.alloy,side*(sideX+.003),r*.222,.031,16);cap(m.trim,side*(sideX+.023),r*.098,.008,12);
  if(high)for(let i=0;i<5;i++){
    const a=TAU*i/5;
    p.box(m.brushed,[side*(sideX+.023),r*.155*Math.cos(a),r*.155*Math.sin(a)],[.005,.012,.012]);
  }
  p.finish(grp,high);
  return grp;
}
function buildProcedural(id,color,high,ghost){
  const s=SPECS[id],m=paintMaterials(color,high,ghost),p=new Parts(),root=new THREE.Group(),wheels=[];
  root.name='Vehicle';root.userData.originalDOMUnderground=true;
  addShell(p,s,m,high);cabin(p,s,m,high,id);fascia(p,s,m,id,high);
  for(const side of [-1,1])for(let index=0;index<2;index++){
    const t=s.axes[index],x=side*(halfWidth(s,t)-s.width*.053),z=longitudinal(s,t);
    const yaw=new THREE.Group(),spin=tyre(s,m,high,side);
    yaw.position.set(x,s.wheel,z);yaw.name='Axle_'+(index?'R':'F')+(side>0?'R':'L');
    spin.name='Wheel_'+(index?'R':'F')+(side>0?'R':'L');
    yaw.add(spin);root.add(yaw);wheels.push({yaw,spin,front:index===0});
    if(high){
      p.box(m.caliper,[x+side*s.width*.036,s.wheel-.002,z+s.wheel*.43],[.074,.161,.067],[.15,0,0]);
    }
  }
  p.finish(root,high);
  if(!high)compactTraffic(root,wheels,ghost);
  return {root,wheels,paints:[m.paint],rear:[m.red],radius:s.wheel};
}

// Distant vehicles draw their opaque static body and four tyres in a handful of batches.
function compactTraffic(root,wheels,ghost){
  const keep=new Set(wheels.map(w=>w.yaw));
  const meshGroups=[root,...wheels.map(w=>w.spin)];
  const unified=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.39,metalness:.38,side:THREE.DoubleSide});
  unified.name='TrafficDetails';
  const old=new Set();
  if(ghost){unified.dispose();return;}
  for(const parent of meshGroups){
    const meshes=parent.children.filter(o=>o.isMesh&&!keep.has(o)&&!['BodyPaint','HeadlightLens','RearLens'].includes(o.material.name));
    if(!meshes.length)continue;
    const p=new Parts(),colors=[];
    for(const mesh of meshes){
      const mat=mesh.material,c=mat.color;
      for(let i=0;i<mesh.geometry.attributes.position.count;i++)colors.push(c.r,c.g,c.b);
      p.add(mesh.geometry,unified);old.add(mat);parent.remove(mesh);
    }
    p.finish(parent,false);
    parent.children.at(-1).geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  }
  old.forEach(m=>m.dispose());
}
function disposeTree(root){
  const geoms=new Set(),mats=new Set(),textures=new Set(),skeletons=new Set();
  root.traverse(o=>{
    if(o.geometry)geoms.add(o.geometry);
    if(o.skeleton)skeletons.add(o.skeleton);
    const a=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];
    for(const m of a){mats.add(m);for(const t of Object.values(m))if(t?.isTexture)textures.add(t);}
  });
  geoms.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());
  textures.forEach(t=>{t.dispose();if(t.source?.data?.close)t.source.data.close();});
  skeletons.forEach(s=>s.dispose());root.removeFromParent();
}
function modelParts(scene,id,color) {
  const bounds=new THREE.Box3().setFromObject(scene),extent=bounds.getSize(v(0,0,0));
  if(!Number.isFinite(extent.z)||extent.z<.0001)throw Error('Empty vehicle model');
  const center=bounds.getCenter(v(0,0,0)),root=new THREE.Group(),positioned=new THREE.Group();
  // Preserve the shipped cars' exact wheelbase and suspension height.
  const original=scene.userData.originalDOMUnderground||scene.children.some(o=>o.userData.originalDOMUnderground);
  const k=original?1:SPECS[id].length/extent.z;
  positioned.scale.setScalar(k);
  positioned.position.set(original?0:-center.x*k,original?0:-bounds.min.y*k,original?0:-center.z*k);
  root.add(positioned);positioned.add(scene);
  const candidates=[], paints=new Set(),rear=new Set(),all=[];
  const matches=n=>/(wheel|tire|tyre)/i.test(n)&&!/(steer|arch|well|housing|socket|marker)/i.test(n);
  scene.traverse(node=>{
    if(matches(node.name)&&!node.isBone)candidates.push(node);
    if(!node.isMesh)return;
    node.castShadow=true;node.receiveShadow=true;
    for(const mat of Array.isArray(node.material)?node.material:[node.material]){
      all.push(mat);
      if(/(body.?paint|body.?work|car.?paint|exterior.?paint|paint)/i.test(mat.name)||(/(body|chassis|coachwork)/i.test(node.name)&&!/(glass|rubber|trim|chrome|plate|interior)/i.test(mat.name)))paints.add(mat);
      if(/(RearLens|tail.?light|brake.?light)/i.test(mat.name)&&mat.emissive)rear.add(mat);
    }
  });
  if(!paints.size){
    const possible=all.find(m=>/(body|exterior|enamel)/i.test(m.name)&&m.color);
    if(possible)paints.add(possible);
  }
  paints.forEach(m=>m.color?.set(color));
  const wheels=[];
  root.updateWorldMatrix(true,true);
  // Reparent around a hub expressed in normalized vehicle space even if the source
  // mesh has an arbitrary origin, local rotation, or a non-metre source scale.
  const accepted=new Set();
  const rigidWheels=candidates.filter(node=>{
    let parent=node.parent;
    while(parent){if(accepted.has(parent))return false;parent=parent.parent;}
    const box=new THREE.Box3().setFromObject(node);
    if(box.isEmpty())return false;
    const size=box.getSize(v(0,0,0));
    // Common exporters use one "Wheels" collection above four wheel subtrees.
    // Skip the collection, then evaluate each independently movable descendant.
    if(size.z>SPECS[id].length*.44||size.x>SPECS[id].width*.55)return false;
    accepted.add(node);return true;
  });
  for(const node of rigidWheels){
    const hub=new THREE.Box3().setFromObject(node).getCenter(v(0,0,0));
    const yaw=new THREE.Group(),spin=new THREE.Group();
    yaw.position.copy(hub);yaw.add(spin);root.add(yaw);
    root.updateWorldMatrix(true,true);spin.attach(node);
    wheels.push({yaw,spin,front:hub.z<0});
  }
  return {root,wheels,paints:[...paints],rear:[...rear],radius:SPECS[id].wheel};
}
function optics(root,s){
  const sprites=[];
  const size=128,bytes=new Uint8Array(size*size*4);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const xx=(x+.5-size/2)/(size/2),yy=(y+.5-size/2)/(size/2);
    const glow=Math.exp(-9*Math.abs(xx)-10*Math.abs(yy))*.85+Math.exp(-3.4*Math.abs(xx)-62*Math.abs(yy))*.42;
    bytes.set([215,230,255,Math.min(255,Math.round(glow*255))],(y*size+x)*4);
  }
  const tex=new THREE.DataTexture(bytes,size,size,THREE.RGBAFormat);tex.magFilter=THREE.LinearFilter;tex.minFilter=THREE.LinearFilter;tex.needsUpdate=true;
  const headMat=new THREE.SpriteMaterial({map:tex,transparent:true,opacity:.62,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false});
  const tailMat=headMat.clone();tailMat.color.setHex(0xd92929);tailMat.opacity=.32;
  root.userData.headlights=[];
  for(const side of [-1,1]){
    const x=side*s.width*.351;
    const lamp=new THREE.SpotLight(0xdce7f5,38,64,.273,.71,1.23);
    lamp.position.set(x,s.nose+.04,-s.length*.5+.035);
    lamp.target.position.set(x+side*.67,.01,-32);
    lamp.castShadow=false;root.add(lamp,lamp.target);root.userData.headlights.push(lamp);
    const head=new THREE.Sprite(headMat),tail=new THREE.Sprite(tailMat);
    head.position.copy(lamp.position);head.position.z-=.05;head.scale.set(1.02,.39,1);
    tail.position.set(side*s.width*.349,s.deck-.168,s.length*.5+.026);
    tail.scale.set(.82,.28,1);root.add(head,tail);sprites.push(tail);
  }
  return {tailMat,sprites,dispose(){headMat.dispose();tailMat.dispose();tex.dispose();}};
}

const modelBytes=new Map();
function fetchModel(id) {
  if(!modelBytes.has(id)){
    const url=new URL('./'+id+'.glb',import.meta.url);
    const promise=fetch(url).then(r=>{
      if(!r.ok)throw Error('Vehicle file unavailable');
      return r.arrayBuffer();
    }).then(bytes=>{
      if(bytes.byteLength<20||new DataView(bytes).getUint32(0,true)!==0x46546c67)throw Error('Invalid GLB file');
      return bytes;
    }).catch(error=>{modelBytes.delete(id);throw error;});
    modelBytes.set(id,promise);
  }
  return modelBytes.get(id);
}
/** speed in metres/second, steer/brake normalized, roll/pitch in radians. */
export function createCar(modelId='coupe',color='#713336',{detail='high',ghost=false,lamps=false,allowModel=false}={}) {
  // Extra cars are named like 'hatch-turbo' and use the body of the car before the dash.
  const body=String(modelId).split('-')[0];
  const id=Object.hasOwn(SPECS,body)?body:'coupe';
  const group=new THREE.Group(),suspension=new THREE.Group();
  group.name='Vehicle_'+id;group.add(suspension);
  let car=buildProcedural(id,color,detail==='high'&&!ghost,ghost),alive=true,angle=0,paint=color;
  suspension.add(car.root);
  const lights=lamps&&!ghost?optics(group,SPECS[id]):null;
  const ready=allowModel&&!ghost?fetchModel(id).then(async bytes=>{
    if(!alive)return false;
    const doc=await new GLTFLoader().parseAsync(bytes,new URL('./',import.meta.url).href);
    if(!alive){disposeTree(doc.scene);return false;}
    let imported;
    try{imported=modelParts(doc.scene,id,paint);}
    catch{disposeTree(doc.scene);return false;}
    disposeTree(car.root);car=imported;suspension.add(car.root);
    group.userData.modelSource='glb';return true;
  }).catch(()=>false):Promise.resolve(false);
  group.userData.modelSource='procedural';
  return {
    group,ready,
    setPaint(value){paint=value;if(!ghost)car.paints.forEach(m=>m.color?.set(value));},
    update({dt=0,speed=0,steer=0,brake=0,roll=0,pitch=0}={}){
      if(!alive)return;
      angle=(angle-speed*dt/car.radius)%TAU;
      for(const w of car.wheels){
        if(w.front)w.yaw.rotation.y=-clamp(steer,-1,1)*.43;
        w.spin.rotation.x=angle;
      }
      suspension.rotation.z=roll;suspension.rotation.x=pitch;
      if(!ghost)for(const mat of car.rear)mat.emissiveIntensity=1.35+clamp(brake,0,1)*2.65;
      if(lights)lights.tailMat.opacity=.32+clamp(brake,0,1)*.41;
    },
    dispose(){
      if(!alive)return;alive=false;disposeTree(car.root);lights?.dispose();group.clear();group.removeFromParent();
    }
  };
}
