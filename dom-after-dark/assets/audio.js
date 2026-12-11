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
    // Police siren (two-tone wail) and a separate bus for beeps and stingers.
    this.sirenLevel=gain(0,master);
    this.sirenTone=oscillator('triangle',760,filter('lowpass',2400,.6,this.sirenLevel));
    this.fx=gain(.55,limiter);
  }
  beep(freq=660,length=.14,type='square',volume=.22,delay=0) {
    if(!this.context || !this.enabled) return;
    const ctx=this.context,t=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain();
    o.type=type;o.frequency.setValueAtTime(freq,t);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(volume,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+length);
    o.connect(g);g.connect(this.fx);o.start(t);o.stop(t+length+.03);
  }
  count(n) { // 3, 2, 1 are low beeps. 0 is GO.
    if(n>0) this.beep(520,.16,'square',.2); else this.beep(1040,.5,'square',.24);
  }
  stinger(kind) {
    if(kind==='win') [523,659,784,1047].forEach((f,i)=>this.beep(f,.32,'triangle',.26,i*.14));
    else if(kind==='busted') {for(let i=0;i<6;i++) this.beep(i%2?640:960,.18,'sawtooth',.2,i*.2);}
    else if(kind==='lose') [330,262,196].forEach((f,i)=>this.beep(f,.4,'triangle',.24,i*.22));
    else if(kind==='alert') {this.beep(960,.16,'sawtooth',.2);this.beep(640,.2,'sawtooth',.2,.18);}
    else if(kind==='bust') this.beep(300,.35,'sawtooth',.18);
  }
  ramp(param,value,seconds=.07) {
    param.setTargetAtTime(value,this.context.currentTime,seconds);
  }
  update(sim) {
    if(!this.context || !this.enabled || sim.status!=='running') {this.pause();return;}
    const ctx=this.context,now=ctx.currentTime;
    if(this.lastRun!==sim.runId) {
      this.lastRun=sim.runId;this.lastShift=sim.shiftSerial;this.lastHit=sim.collisionSerial;
      this.lastAlert=sim.alertSerial;this.lastBust=sim.bustSerial;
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
    if(this.lastAlert!==sim.alertSerial) {this.lastAlert=sim.alertSerial;this.stinger('alert');}
    if(this.lastBust!==sim.bustSerial) {this.lastBust=sim.bustSerial;if(!sim.busted) this.stinger('bust');}
    // Siren: louder as the nearest police car closes in, with a slow two-tone wail.
    const wail=720+Math.sin(sim.elapsed*5.2)*210;
    this.ramp(this.sirenTone.frequency,wail,.03);
    this.ramp(this.sirenLevel.gain,(sim.copNear||0)**1.5*.07,.2);
    this.lastShift=sim.shiftSerial; this.lastElapsed=sim.elapsed;
  }
  setEnabled(enabled) {this.enabled=!!enabled;if(!this.enabled)this.pause();}
  pause() {
    if(this.context && this.moving) {this.moving=false;this.ramp(this.master.gain,0,.025);}
    if(this.context && this.sirenLevel) this.ramp(this.sirenLevel.gain,0,.05);
  }
  dispose() {
    for(const node of this.nodes) {try{node.stop?.();node.disconnect();}catch{}}
    this.nodes=[];
    if(this.context && this.context.state!=='closed') this.context.close().catch(()=>{});
    this.context=null;this.moving=false;
  }
}
