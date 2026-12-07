(function(){
  const $=s=>document.querySelector(s);
  const root=document.body.dataset.game||'hub';
  const header=document.querySelector('[data-header]');
  if(header)header.innerHTML='<a class="brand" href="dom-after-dark.html"><span class="brand-mark">DOM</span><span>GAMES <span style="color:var(--red)">/</span> AFTER DARK</span></a><span class="top-spacer"></span><a class="back-link" href="dom-after-dark.html">← After Dark</a><a class="back-link" style="margin-left:16px" href="../index.html">DOM Games home</a>';
  window.DOMAD={
    get(k,fallback){try{const v=localStorage.getItem('domad-'+k);return v===null?fallback:JSON.parse(v)}catch(e){return fallback}},
    set(k,v){try{localStorage.setItem('domad-'+k,JSON.stringify(v));return true}catch(e){return false}},
    best(k,v){const old=Number(this.get('best-'+k,0))||0;if(v>old)this.set('best-'+k,v);return Math.max(old,v)},
    sound(){try{const c=new (window.AudioContext||window.webkitAudioContext)();let active=true;return {play(type='tap'){if(!active)return;const map={tap:[480,.05],coin:[880,.09],win:[660,.2],lose:[170,.25],alarm:[120,.4],hit:[95,.12]};let [f,d]=map[type]||map.tap;let o=c.createOscillator(),g=c.createGain();o.type=type==='alarm'?'sawtooth':'sine';o.frequency.value=f;g.gain.value=.07;o.connect(g);g.connect(c.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,c.currentTime+d);o.stop(c.currentTime+d)},toggle(v){active=v},close(){c.close()}}}catch(e){return {play(){},toggle(){},close(){}}}},
    escape(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
  };
  document.querySelectorAll('[data-best]').forEach(el=>{el.textContent=DOMAD.get('best-'+el.dataset.best,'—')});
})();
