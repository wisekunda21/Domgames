import * as T from './three.module.js';
import {random,disposeGroup} from './world-art.js';

export class RaceEffects {
  constructor(scene) {
    this.group=new T.Group();scene.add(this.group);this.time=0;this.tick=0;
    this.markIndex=0;this.skidTime=0;this.particleIndex=0;
    this.rng=random(58182);
    const geo=new T.BufferGeometry(),rain=new Float32Array(6*1000);
    for(let i=0;i<1000;i++){
      const j=i*6; rain[j]=rain[j+3]=(this.rng()-.5)*49;
      rain[j+1]=rain[j+4]=this.rng()*16;
      rain[j+2]=rain[j+5]=-this.rng()*54+11;
    }
    const tips=new Float32Array(2000);for(let i=0;i<1000;i++)tips[i*2+1]=1;
    geo.setAttribute('position',new T.BufferAttribute(rain,3));
    geo.setAttribute('tip',new T.BufferAttribute(tips,1));
    this.rainMat=new T.ShaderMaterial({
      uniforms:{clock:{value:0},speed:{value:0}},
      vertexShader:`attribute float tip; uniform float clock,speed; varying float alpha;
      void main(){vec3 p=position;
        p.y=mod(p.y-clock*13.5,16.)+tip*.29;
        p.x=mod(p.x-clock*1.45+25.,49.)-24.5+tip*.055;
        p.z=mod(p.z+clock*(1.4+speed*.72)+42.,54.)-42.-tip*(.04+speed*.004);
        alpha=clamp(1.-abs(p.z+4.)/50.,.08,1.)*(.5+.5*tip);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
      fragmentShader:`varying float alpha;void main(){gl_FragColor=vec4(.41,.51,.62,.26*alpha);}`,
      transparent:true,depthWrite:false,blending:T.AdditiveBlending
    });
    this.rain=new T.LineSegments(geo,this.rainMat);this.rain.frustumCulled=false;this.group.add(this.rain);
    const total=256;this.activeParticles=128;
    this.p=new Float32Array(total*3);this.p.fill(-10000);
    this.v=new Float32Array(total*3); this.meta=new Float32Array(total*4);this.life=new Float32Array(total);
    this.alive=new Float32Array(total);this.sizes=new Float32Array(total);this.colors=new Float32Array(total*3);
    const pg=new T.BufferGeometry(); pg.setAttribute('position',new T.BufferAttribute(this.p,3).setUsage(T.DynamicDrawUsage));
    pg.setAttribute('life',new T.BufferAttribute(this.alive,1).setUsage(T.DynamicDrawUsage));
    pg.setAttribute('size',new T.BufferAttribute(this.sizes,1).setUsage(T.DynamicDrawUsage));
    pg.setAttribute('pColor',new T.BufferAttribute(this.colors,3).setUsage(T.DynamicDrawUsage));
    const pm=new T.ShaderMaterial({
      uniforms:{pixelScale:{value:400}},vertexShader:`attribute float size,life;attribute vec3 pColor;uniform float pixelScale;varying vec4 tint;void main(){
      vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;
      gl_PointSize=clamp(size*pixelScale/max(1.,-mv.z),1.,76.);tint=vec4(pColor,life);}`,
      fragmentShader:`varying vec4 tint;void main(){float r=length(gl_PointCoord-.5)*2.;float f=1.-smoothstep(.05,1.,r);gl_FragColor=vec4(tint.rgb,tint.a*f*f);}`,
      transparent:true,depthWrite:false
    });
    this.particles=new T.Points(pg,pm);this.particles.frustumCulled=false;this.group.add(this.particles);
    this.marks=new T.InstancedMesh(new T.PlaneGeometry(.16,1).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0x0a0b0c,transparent:true,opacity:.74,depthWrite:false}),120);
    this.marks.count=0;this.marks.frustumCulled=false;this.marks.instanceMatrix.setUsage(T.DynamicDrawUsage);
    this.group.add(this.marks);this.transform=new T.Object3D(); this.prevImpact=0;
    this.lastSkid=[new T.Vector3(),new T.Vector3()];this.wasSkidding=false;
    const streakGeo=new T.BufferGeometry(),points=[];
    for(let i=0;i<32;i++){
      const a=this.rng()*Math.PI*2,x=Math.cos(a)*(4+this.rng()*5),y=Math.sin(a)*4+2,z=-8-this.rng()*11;
      points.push(x,y,z,x*1.035,y+.015,z+.85);
    }
    streakGeo.setAttribute('position',new T.Float32BufferAttribute(points,3));
    this.streaks=new T.LineSegments(streakGeo,new T.LineBasicMaterial({color:0xb4c2c7,transparent:true,opacity:0,depthWrite:false}));
    this.group.add(this.streaks);
  }
  configure(q,reduce,stress=0) {
    this.reduced=reduce;
    this.rain.geometry.setDrawRange(0,reduce?0:2*Math.floor((q==='high'?900:q==='medium'?370:100)/(1+stress)));
    this.activeParticles=Math.max(16,Math.round((q==='high'?256:q==='medium'?128:52)/(1+stress)));
    this.particles.geometry.setDrawRange(0,this.activeParticles);
    this.streaks.visible=!reduce && q!=='low' && stress<3;
  }
  emit(x,y,z,kind){
    const i=this.particleIndex++%this.activeParticles,j=i*3,s=this.rng,r=s();
    this.p.set([x,y,z],j);
    if(kind==='spark'){
      this.v.set([(s()-.5)*14,2+s()*5,(s()-.55)*9],j);
      this.colors.set([1,.36+.36*r,.055],j);this.sizes[i]=.05+r*.10;this.life[i]=.34+r*.24;
    }else if(kind==='fire'){
      this.v.set([(s()-.5)*.48,s()*.37,1+s()*2.5],j);
      this.colors.set([1,.25+.38*r,.07],j);this.sizes[i]=.12+r*.15;this.life[i]=.105+r*.13;
    }else{
      this.v.set([(s()-.5)*1.25,.52+s()*.7,s()*.65],j);
      this.colors.set([.39,.40,.42],j);this.sizes[i]=kind==='smoke'?.47+r*.55:.16+r*.19;this.life[i]=.39+r*.48;
    }
    this.meta.set([this.life[i],kind==='spark'?-13:0,kind==='spark'||kind==='fire'?.96:.4,kind==='smoke'?1.4:.22],i*4);
  }
  update(dt,s,car,camera,height) {
    this.time+=dt;this.tick+=dt;const speed=Math.max(0,s.speed||0),x=car.position.x,z=car.position.z,a=car.rotation.y,c=Math.cos(a),sin=Math.sin(a);
    const brake=s.brake||0, slip=Math.abs(s.drift||0),impact=s.impact||0;
    this.rain.position.set(x,0,z);this.rainMat.uniforms.clock.value=this.time;this.rainMat.uniforms.speed.value=speed;
    this.streaks.position.copy(camera.position);this.streaks.quaternion.copy(camera.quaternion);this.streaks.material.opacity=this.reduced?0:Math.max(0,Math.min(.13,(speed-49)*.004+(s.boost?.055:0)));
    this.particles.material.uniforms.pixelScale.value=height*.92;
    if(impact>.54 && this.prevImpact<.48 && !this.reduced){
      for(let i=0;i<Math.round(this.activeParticles*.14);i++) this.emit(x+(s.x>0?1:-1),.46,z-.55,'spark');
    }
    this.prevImpact=impact;
    const skidding=slip>.24 || (brake>.6 && speed>15);
    this.skidTime+=dt;
    if(skidding && speed>3 && this.skidTime>=.035){
      for(let i=0;i<2;i++){
        const dx=i===0?-.73:.73,px=x+dx*c+1.37*sin,pz=z-dx*sin+1.37*c,last=this.lastSkid[i];
        if(this.wasSkidding){
          const ddx=px-last.x,ddz=pz-last.z,len=Math.hypot(ddx,ddz);
          if(len>0 && len<11){
            this.transform.position.set((px+last.x)/2,.015,(pz+last.z)/2);this.transform.rotation.set(0,Math.atan2(ddx,ddz),0);this.transform.scale.set(1,1,len+.07);
            this.transform.updateMatrix(); this.marks.setMatrixAt(this.markIndex++%120,this.transform.matrix);
            this.marks.count=Math.min(this.markIndex,120);this.marks.instanceMatrix.needsUpdate=true;
          }
        }
        last.set(px,0,pz); if(!this.reduced)this.emit(px,.18,pz,'smoke');
      }
      this.wasSkidding=true;this.skidTime=0;
    }
    if(!skidding)this.wasSkidding=false;
    if(this.tick>=.04&&!this.reduced){
      this.tick=0;
      const dx=-.55, dz=2.03,px=x+dx*c+dz*sin,pz=z-dx*sin+dz*c;
      if(s.boost) {for(let i=0;i<4;i++)this.emit(px,.34,pz,'fire');}
      else if(speed<7)this.emit(px,.37,pz,'exhaust');
    }
    for(let i=0;i<this.activeParticles;i++){
      const j=i*3,m=i*4;
      if(this.life[i]<=0) {this.alive[i]=0;continue;}
      this.life[i]-=dt;this.v[j+1]+=this.meta[m+1]*dt;
      for(let k=0;k<3;k++)this.p[j+k]+=this.v[j+k]*dt;
      this.sizes[i]+=dt*this.meta[m+3];this.alive[i]=Math.max(0,this.life[i]/this.meta[m])*this.meta[m+2];
    }
    for(const a of Object.values(this.particles.geometry.attributes))a.needsUpdate=true;
  }
  dispose(){disposeGroup(this.group);}
}
