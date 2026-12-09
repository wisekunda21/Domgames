// Original, deterministic procedural textures. None of these canvases load external artwork.
import * as T from './three.module.js';

export function random(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
function surface(w, h = w) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas.getContext('2d');
}
export function texture(ctx, color = true) {
  const tx = new T.CanvasTexture(ctx.canvas);
  tx.colorSpace = color ? T.SRGBColorSpace : T.NoColorSpace;
  tx.wrapS = tx.wrapT = T.RepeatWrapping;
  tx.anisotropy = 4;
  return tx;
}
export function softTexture(streak = false) {
  const c = surface(96);
  const glow = c.createRadialGradient(48, 48, 0, 48, 48, 47);
  glow.addColorStop(0, 'rgba(255,255,255,0.95)');
  glow.addColorStop(streak ? .1 : .35, 'rgba(255,255,255,0.65)');
  glow.addColorStop(.7, 'rgba(255,255,255,0.12)');
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = glow;
  c.fillRect(0, 0, 96, 96);
  return texture(c);
}
export function concreteTexture(seed = 56) {
  const rng = random(seed), c = surface(512);
  const image = c.createImageData(512, 512);
  for (let i = 0; i < image.data.length; i += 4) {
    const n = 94 + rng() * 24;
    image.data.set([n, n + 1, n + 2, 255], i);
  }
  c.putImageData(image, 0, 0);
  for (let i = 0; i < 1600; i++) {
    c.fillStyle = rng() > .5 ? 'rgba(6,8,10,.07)' : 'rgba(230,224,218,.04)';
    c.fillRect(rng() * 512, rng() * 512, 1 + rng() * 3, 2 + rng() * 32);
  }
  const tx = texture(c);
  return tx;
}
export function roadTextures() {
  const w = 512, h = 1024, c = surface(w, h), orm = surface(w, h);
  const rng = random(19477), rgb = c.createImageData(w,h), rma = orm.createImageData(w,h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const v = y / h * Math.PI * 2;
      const wet = Math.sin(x * .072 + Math.sin(v) * 2.8 + Math.cos(2*v)*.8) + Math.cos(x * .133 + Math.sin(v*3)) * .46;
      const n = 38 + rng() * 20 + wet * 4;
      rgb.data.set([n, n + 1, n + 3, 255], i);
      rma.data.set([255, Math.min(215, Math.max(19, 117 + wet * 39 + rng() * 24)), Math.max(10,77-wet*34),255],i);
    }
  }
  c.putImageData(rgb, 0, 0);
  orm.putImageData(rma, 0, 0);
  c.fillStyle = '#a5a29a';
  for (const lane of [128,256,384]) {
    for (const yy of [0,512]) c.fillRect(lane - 1.6, yy + 73,3.2,177);
  }
  c.fillStyle = '#a49677';
  for (const x of [11, 499]) c.fillRect(x,0,2.5,h);
  // Painted through-arrow on one of the outer lanes.
  c.fillStyle = 'rgba(174,176,166,.78)';
  c.beginPath(); c.moveTo(62,674); c.lineTo(77,720); c.lineTo(66,711);
  c.lineTo(66,770); c.lineTo(59,770); c.lineTo(59,711); c.lineTo(49,720); c.closePath(); c.fill();
  c.save(); c.translate(351,367); c.strokeStyle = '#555455'; c.fillStyle = '#33363a';
  c.lineWidth = 1.8; c.beginPath(); c.arc(0,0,13,0,Math.PI*2); c.fill(); c.stroke();
  c.beginPath(); c.arc(0,0,10.3,0,Math.PI*2); c.stroke();
  for (let x=-6; x<=6; x+=3) for (let y=-6;y<=6;y+=3) c.fillRect(x,y,1.4,1.4);
  c.restore();
  for (let i=0;i<6300;i++) {
    c.fillStyle = 'rgba(33,34,36,.29)';
    c.fillRect(rng()*w,rng()*h,.8+rng()*2.4,.8+rng()*3.5);
  }
  return {map:texture(c), orm:texture(orm,false)};
}

export function facadeTextures(seed, type) {
  const rng=random(seed), c=surface(256,512), e=surface(256,512);
  c.fillStyle=['#303238','#2d3236','#2c302e'][type]; c.fillRect(0,0,256,512);
  e.fillStyle='#000'; e.fillRect(0,0,256,512);
  const cols=type===1?6:8, floors=type===2?10:17;
  for(let row=0;row<floors;row++) {
    const h=512/floors,y=Math.round(row*h);
    c.fillStyle= row%4===0?'#475057':'#373b41'; c.fillRect(0,y,256,2);
    for(let col=0;col<cols;col++) {
      const x=col*256/cols+4, wy=y+5, ww=256/cols-9, wh=h-12;
      c.fillStyle='#141a20'; c.fillRect(x-1,wy-1,ww+2,wh+2);
      c.fillStyle='#273139'; c.fillRect(x,wy,ww,wh);
      if(rng()>(type===2?.91:.7)) {
        const l=.28+rng()*.7;
        e.fillStyle=rng()>.45 ? 'rgb('+[186*l,155*l,118*l].map(Math.round)+')' : 'rgb('+[136*l,158*l,164*l].map(Math.round)+')';
        e.fillRect(x,wy,ww,wh);
        e.fillStyle='rgba(5,9,12,.68)'; e.fillRect(x,wy+wh*(.2+rng()*.45),ww,1);
        if(rng()>.48) e.fillRect(x+ww*.54,wy,1,wh);
      }
      c.fillStyle='rgba(105,113,118,.32)'; c.fillRect(x+ww+1,wy,1,h-5);
    }
  }
  return {map:texture(c),emissiveMap:texture(e)};
}
export function signTexture(type,track='dockline') {
  const c=surface(768,256);
  if(type==='freight'){
    c.fillStyle='#232c32';c.fillRect(0,0,768,256);
    c.fillStyle='#945447';c.beginPath();c.moveTo(0,0);c.lineTo(235,0);c.lineTo(98,256);c.lineTo(0,256);c.fill();
    c.strokeStyle='#c3b495';c.lineWidth=10;
    for(let j=0;j<3;j++){c.beginPath();c.moveTo(29+j*19,155);c.lineTo(63+j*19,92);c.lineTo(80+j*19,113);c.stroke();}
    c.fillStyle='#dad4bf';c.font='bold 66px sans-serif';c.fillText('NORTHPORT',205,109);
    c.fillStyle='#a5a697';c.font='bold 30px sans-serif';c.fillText('FREIGHT TERMINAL',209,158);
    c.fillStyle='#c4a66b';c.fillRect(209,184,318,5);
  } else if(type==='garage') {
    c.fillStyle='#222a2d'; c.fillRect(0,0,768,256);
    c.fillStyle='#9b442f'; c.fillRect(0,0,20,256);
    c.fillStyle='#afb3ab'; c.font='bold 124px sans-serif'; c.fillText('BAY  01',57,150);
    c.fillStyle='#898f8a'; c.font='bold 25px sans-serif'; c.fillText('D O C K L A N D   /   M O T O R   W O R K S',60,201);
  } else {
    c.fillStyle=type==='district'?'#283b3c':'#2c333d'; c.fillRect(0,0,768,256);
    c.strokeStyle='#a4aaa0'; c.lineWidth=4; c.strokeRect(8,8,752,240);
    c.fillStyle='#bcc1ad'; c.fillRect(37,37,93,42);
    const names={
      dockline:['A 08','NORTH DOCK','Freight terminal','EAST DOCKLANDS','Dockline Sprint'],
      foundry:['F 03','OLD FOUNDRY','Metalworks district','FURNACE ROW','Foundry Run'],
      viaduct:['N 12','NORTH VIADUCT','Elevated freightway','RIVER CROSSING','Viaduct Run'],
      crown:['C 01','CENTRAL HEIGHTS','City ring road','CROWN DISTRICT','Midnight Crown']
    };
    const words=names[track]||['D 24','NIGHT NETWORK','Daily route','CITY CIRCUIT','Daily Run'];
    c.fillStyle='#2b3333'; c.font='bold 30px sans-serif'; c.fillText(words[0],49,68);
    c.fillStyle='#d4d2c3'; c.font='bold 58px sans-serif'; c.fillText(type==='district'?words[1]:words[3],38,149,550);
    c.font='24px sans-serif'; c.fillText(type==='district'?words[2]:words[4],41,196);
    c.strokeStyle='#dddcc8'; c.lineWidth=10; c.beginPath(); c.moveTo(675,182); c.lineTo(675,67);
    c.lineTo(646,102); c.moveTo(675,67); c.lineTo(704,102); c.stroke();
  }
  const tx=texture(c); tx.wrapS=tx.wrapT=T.ClampToEdgeWrapping; return tx;
}
export function mesh(parent,geometry,material,x=0,y=0,z=0) {
  const m=new T.Mesh(geometry,material); m.position.set(x,y,z); parent.add(m); return m;
}
export function disposeGroup(group) {
  if (!group) return;
  const geometries=new Set(), materials=new Set(), textures=new Set();
  group.traverse(obj=>{
    if(obj.isInstancedMesh) obj.dispose();
    if(obj.geometry) geometries.add(obj.geometry);
    if(obj.material) for(const mat of [].concat(obj.material)) {
      materials.add(mat);
      for(const v of Object.values(mat)) if(v?.isTexture) textures.add(v);
      for(const v of Object.values(mat.uniforms || {})) if(v?.value?.isTexture) textures.add(v.value);
    }
    if(obj.shadow) { obj.shadow.map?.dispose(); obj.shadow.mapPass?.dispose(); }
  });
  textures.forEach(t=>t.dispose()); materials.forEach(m=>m.dispose()); geometries.forEach(g=>g.dispose());
  group.removeFromParent(); group.clear();
}
