import * as THREE from "../../dom-after-dark/assets/three.module.js";
import { GLTFLoader } from "../../dom-after-dark/assets/GLTFLoader.js";
import { reportMissing } from "../copperline/actors.js";

const templates = new Map(),loader=new GLTFLoader();
function model(name) {
  if(!templates.has(name)){
    const url=new URL("./fleet/"+name+".glb",import.meta.url).href;
    templates.set(name,loader.loadAsync(url).then(g=>g.scene).catch(error=>{
      templates.delete(name);reportMissing(url,error);throw error;
    }));
  }
  return templates.get(name);
}
export function carMesh(type,color,design=type) {
  const root=new THREE.Group();
  root.name=design;
  const paint=new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:.36,metalness:.23});
  if(design==="sedan")paint.color.set(color).multiplyScalar(2);
  const wheels=[];
  const lights=type==="patrol"?{red:new THREE.Group(),blue:new THREE.Group()}:null;
  let loaded=false,busy=false,retryAt=0,far=null,near=null,farBusy=false,wantFar=false;
  function present(visible,distance=0){
    root.visible=visible;
    wantFar=distance>(wantFar?18:23);
    if(near)near.visible=!wantFar||!far;
    if(far)far.visible=wantFar||!near;
    if(visible&&wantFar){
      if(!far&&!farBusy&&performance.now()>=retryAt){
        farBusy=true;
        model(design+"-far").then(original=>{
          far=original.clone(true);root.add(far);far.visible=wantFar||!near;
          if(near)near.visible=!wantFar;
        }).catch(()=>{retryAt=performance.now()+8000}).finally(()=>{farBusy=false});
      }
      return;
    }
    if(!visible||loaded||busy||performance.now()<retryAt)return;
    busy=true;
    model(design).then(original=>{
      const body=original.clone(true);
      body.traverse(mesh=>{
        if(!mesh.isMesh)return;
        if(mesh.name==="Paint")mesh.material=paint;
        if(mesh.name.startsWith("Wheel"))wheels.push(mesh);
        if(lights&&mesh.name.startsWith("beacon_")){
          let key=mesh.name.substring(7);
          mesh.visible=lights[key].visible;
          lights[key]=mesh;
          mesh.material=mesh.material.clone();
          mesh.material.emissive.set(key==="red"?0xf32720:0x2365fd);
        }
      });
      near=body;
      if(far)far.visible=wantFar;
      body.visible=!wantFar||!far;
      root.add(body);loaded=true;
    }).catch(()=>{retryAt=performance.now()+8000}).finally(()=>{busy=false});
  }
  return {root,wheels,paint,lights,present};
}
