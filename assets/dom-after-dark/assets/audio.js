// One persistent audio graph per game. No downloaded or sampled engine assets.
export class RaceAudio {
  constructor() {
    this.enabled=true; this.context=null; this.nodes=[]; this.moving=false;
    this.lastShift=0; this.lastHit=0; this.lastElapsed=0; this.lastRun=null;
  }
  async unlock() {
    const Context=globalThis.AudioContext || globalThis.webkitAudioContext;
    if(!Context || !this.enabled) return false;
    try {
      if(!this.context) this.build(new Context());
      if(this.context.state==='suspended') await this.context.resume();
      return this.context.state==='running';
    } catch {return false;}
  }
  build(ctx) {
    this.context=ctx;
    const hold=node=>{this.nodes.push(node);return node;};
    const master=this.master=hold(ctx.createGain());
    master.gain.value=0;
    const limiter=hold(ctx.createDynamicsCompressor());
    limiter.threshold.value=-18;limiter.ratio.value=6;
    master.connect(limiter);limiter.connect(ctx.destination);
    const gain=(volume,to)=>{
      const g=hold(ctx.createGain());g.gain.value=volume;g.connect(to);return g;
    };
    const filter=(type,freq,q,to)=>{
      const f=hold(ctx.createBiquadFilter());f.type=type;f.frequency.value=freq;f.Q.value=q;f.connect(to);return f;
    };
    const oscillator=(type,freq,to)=>{
      const o=hold(ctx.createOscillator());o.type=type;o.frequency.value=freq;o.connect(to);o.start();return o;
    };
    this.motor=gain(.08,master);
    this.intake=filter('lowpass',650,.45,this.motor);
    this.crank=oscillator('sawtooth',29,this.intake);
    this.exhaust=oscillator('triangle',60,gain(.75,this.intake));
    this.whistleLevel=gain(0,master);
    this.whistle=oscillator('sine',920,this.whistleLevel);
    const length=ctx.sampleRate*2,buffer=ctx.createBuffer(1,length,ctx.sampleRate);
    const data=buffer.getChannelData(0);
    for(let i=0;i<length;i++) data[i]=Math.random()*2-1;
    const noise=hold(ctx.createBufferSource());noise.buffer=buffer;noise.loop=true;
    this.wind=gain(.01,master);noise.connect(filter('bandpass',530,.65,this.wind));
    noise.connect(filter('highpass',5600,.7,gain(.017,master)));
    this.skid=gain(0,master);noise.connect(filter('bandpass',1750,1.8,this.skid));
    this.bump=gain(.00001,master);noise.connect(filter('lowpass',200,.4,this.bump));
    this.thud=oscillator('sine',73,this.bump);noise.start();
  }
  ramp(param,value,seconds=.07) {
    param.setTargetAtTime(value,this.context.currentTime,seconds);
  }
  update(sim) {
    if(!this.context || !this.enabled || sim.status!=='running') {this.pause();return;}
    const ctx=this.context,now=ctx.currentTime;
    if(this.lastRun!==sim.runId) {
      this.lastRun=sim.runId;this.lastShift=sim.shiftSerial;this.lastHit=sim.collisionSerial;
    }
    if(!this.moving) {this.moving=true;this.ramp(this.master.gain,.62,.065);}
    const hz=sim.rpm/60;
    const profile=sim.carId==='muscle'?.78:sim.carId==='hatch'?1.18:1;
    this.ramp(this.crank.frequency,hz*profile,.055);
    this.ramp(this.exhaust.frequency,hz*1.99*profile,.065);
    this.ramp(this.intake.frequency,290+sim.rpm*.19,.08);
    this.ramp(this.motor.gain,sim.shiftTime>0?.035:.075+sim.speed*.0006,.035);
    this.ramp(this.wind.gain,.014+.12*Math.min(1,sim.speed/65)**2,.17);
    this.ramp(this.skid.gain,sim.drift*.16,.055);
    this.ramp(this.whistle.frequency,720+sim.speed*10,.08);
    this.ramp(this.whistleLevel.gain,sim.boost?.025:0,.095);
    if(this.lastHit!==sim.collisionSerial) {
      this.lastHit=sim.collisionSerial;
      this.bump.gain.cancelScheduledValues(now);
      this.bump.gain.setValueAtTime(.45,now);this.bump.gain.exponentialRampToValueAtTime(.00001,now+.31);
      this.thud.frequency.cancelScheduledValues(now);
      this.thud.frequency.setValueAtTime(88,now);this.thud.frequency.exponentialRampToValueAtTime(39,now+.24);
    }
    this.lastShift=sim.shiftSerial; this.lastElapsed=sim.elapsed;
  }
  setEnabled(enabled) {this.enabled=!!enabled;if(!this.enabled)this.pause();}
  pause() {
    if(this.context && this.moving) {this.moving=false;this.ramp(this.master.gain,0,.025);}
  }
  dispose() {
    for(const node of this.nodes) {try{node.stop?.();node.disconnect();}catch{}}
    this.nodes=[];
    if(this.context && this.context.state!=='closed') this.context.close().catch(()=>{});
    this.context=null;this.moving=false;
  }
}
