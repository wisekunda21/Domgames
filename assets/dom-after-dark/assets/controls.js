// Input is sampled once per animation frame and held across the fixed physics ticks.
export class DriveControls {
  constructor(actions) {
    this.actions = actions;
    this.keys = new Set();
    this.fingers = new Map();
    this.lastButtons = [];
    this.wheelPointer = null;
    this.wheelValue = 0;
    this.controller = new AbortController();
    const on = (target, event, listener) => target.addEventListener(event, listener, {signal:this.controller.signal});
    const drivingKeys = ['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyA','KeyS','KeyD','ShiftLeft','ShiftRight','Space'];
    const shortcuts = {KeyC:'camera',KeyP:'pause',Escape:'pause',KeyR:'restart'};
    on(window,'keydown', event => {
      if (event.altKey || event.ctrlKey || event.metaKey || !actions.isDriving()) return;
      if (drivingKeys.includes(event.code)) { event.preventDefault(); this.keys.add(event.code); }
      if (shortcuts[event.code] && !event.repeat) {event.preventDefault();actions[shortcuts[event.code]]();}
    });
    on(window,'keyup',e => this.keys.delete(e.code));
    on(window,'blur',() => this.reset());
    this.wheel = document.querySelector('#wheel');
    this.ring = document.querySelector('#wheel-ring');
    on(window,'pointerdown',e => {if (e.pointerType === 'touch') document.body.classList.add('touch');});
    on(this.wheel,'pointerdown',e => {
      if (this.wheelPointer !== null) return;
      e.preventDefault();this.wheel.setPointerCapture(e.pointerId);this.wheelPointer=e.pointerId;
      const box=this.wheel.getBoundingClientRect();
      this.wheelCenter=box.left+box.width/2;
      this.wheelTravel=box.width*.43;
      this.setWheel((e.clientX-this.wheelCenter)/this.wheelTravel);
    });
    on(this.wheel,'pointermove',e => {if(e.pointerId===this.wheelPointer) this.setWheel((e.clientX-this.wheelCenter)/this.wheelTravel);});
    on(this.wheel,'lostpointercapture',() => {this.wheelPointer=null;this.setWheel(0);});
    for(const button of document.querySelectorAll('[data-pedal]')) {
      on(button,'pointerdown',e=>{
        e.preventDefault();button.setPointerCapture(e.pointerId);this.fingers.set(e.pointerId,button.dataset.pedal);button.dataset.held='true';
      });
      on(button,'lostpointercapture',e=>{this.fingers.delete(e.pointerId);button.dataset.held=String([...this.fingers.values()].includes(button.dataset.pedal));});
    }
  }
  setWheel(value) {
    this.wheelValue=Math.max(-1,Math.min(1,value));this.ring.style.transform='rotate('+this.wheelValue*80+'deg)';
    this.wheel.setAttribute('aria-valuenow',Math.round(this.wheelValue*100));
  }
  reset() {
    this.keys.clear();this.fingers.clear();this.wheelPointer=null;this.setWheel(0);
    for (const b of document.querySelectorAll('[data-held]')) delete b.dataset.held;
  }
  sample() {
    let pad;
    try{pad=Array.from(navigator.getGamepads?.()||[]).find(p=>p?.connected);}catch{}
    const buttons=pad?.buttons||[];
    const value=i=>buttons[i]?.value||0;
    const rising=i=>!!buttons[i]?.pressed&&!this.lastButtons[i];
    const playing=this.actions.isDriving();
    if(playing) {
      if(rising(9)) this.actions.pause();
      else if(rising(3)) this.actions.camera();
      else if(rising(8)) this.actions.restart();
    } else if(pad) {
      if(rising(9)) this.actions.menuStart();
      else if(rising(1)) this.actions.back();
      else if(rising(12)||rising(14)) this.actions.moveFocus(-1);
      else if(rising(13)||rising(15)) this.actions.moveFocus(1);
      else if(rising(0)) this.actions.activate();
    }
    this.lastButtons=Array.from(buttons,b=>b.pressed);
    const held=key=>this.keys.has(key);
    const touch=new Set(this.fingers.values());
    const axis=pad?.axes?.[0]||0;
    const digital=Number(held('KeyD')||held('ArrowRight'))-Number(held('KeyA')||held('ArrowLeft'));
    return {steer:Math.max(-1,Math.min(1,digital+this.wheelValue+(Math.abs(axis)>.13?axis:0))),
      throttle:Math.max(Number(held('KeyW')||held('ArrowUp')||touch.has('throttle')),value(7)),
      brake:Math.max(Number(held('KeyS')||held('ArrowDown')||touch.has('brake')),value(6)),
      handbrake:held('Space')||touch.has('handbrake')||value(0)>.4,
      nitro:held('ShiftLeft')||held('ShiftRight')||touch.has('nitro')||value(5)>.4};
  }
  dispose(){this.reset();this.controller.abort();}
}
