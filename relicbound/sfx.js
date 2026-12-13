/* DOM RELICBOUND sound effects: original sounds synthesised with Web Audio, so there are no files to go missing.
   Separate from the site's DOMMusic player (which keeps sole control of the 19-track soundtrack). */
(function () {
  'use strict';
  var S = window.RBSfx = { on: true, master: .8, vol: .8 }, C = null, wind = null, stage = 0, nt = 2, live = 0, last = {};
  function ctx() {
    if (C) return C;
    try {
      var A = window.AudioContext || window.webkitAudioContext; C = new A();
      var b = C.createBuffer(1, C.sampleRate * 2, C.sampleRate), d = b.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      S.nb = b; S.out = C.createGain(); S.out.connect(C.destination); S.apply();
    } catch (e) { C = null; }
    return C;
  }
  S.apply = function () { if (S.out) S.out.gain.value = S.on ? S.master * S.vol : 0; };
  function startWind() {
    if (wind || !C) return;
    wind = C.createBufferSource(); wind.buffer = S.nb; wind.loop = true;
    var f = C.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 380;
    var g = C.createGain(); g.gain.value = .05; S.wf = f; S.wg = g;
    wind.connect(f); f.connect(g); g.connect(S.out); wind.start(); S.amb(stage);
  }
  // iPhone mutes Web Audio on the silent switch unless a media element is playing: keep a silent one running.
  function keep() {
    try {
      if (S.ka || !(/iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))) return;
      var n = 4000, b = new Uint8Array(44 + n), v = new DataView(b.buffer), w = function (o, t) { for (var i = 0; i < t.length; i++) b[o + i] = t.charCodeAt(i); };
      w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
      v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true);
      for (var i = 0; i < n; i++) b[44 + i] = 128;
      var a = S.ka = new Audio(URL.createObjectURL(new Blob([b], { type: 'audio/wav' }))); a.loop = true; a.setAttribute('playsinline', ''); a.play().catch(function () {});
    } catch (e) {}
  }
  S.unlock = function () {
    keep();
    var c = ctx(); if (!c) return;
    if (c.state !== 'running') { try { c.resume().then(startWind, function () {}); } catch (e) {} } else startWind();
  };
  S.hold = function (h) { if (!C) return; try { h ? C.suspend() : C.resume(); } catch (e) {} };
  function layer(o, pan, gain) {
    var c = C, t = c.currentTime + (o.t || 0), g = c.createGain(), s, end = t + o.d;
    if (o.w) {
      s = c.createOscillator(); s.type = o.w; s.frequency.setValueAtTime(o.f, t);
      if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, end);
      s.connect(g);
    } else {
      s = c.createBufferSource(); s.buffer = S.nb;
      var f = c.createBiquadFilter(); f.type = o.k || 'bandpass'; f.Q.value = o.q || 1; f.frequency.setValueAtTime(o.f, t);
      if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, end);
      s.connect(f); f.connect(g);
    }
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(o.g * gain, t + .01); g.gain.exponentialRampToValueAtTime(.0001, end);
    var dest = S.out;
    if (pan && c.createStereoPanner) { var p = c.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); g.connect(p); p.connect(dest); } else g.connect(dest);
    live++; s.onended = function () { live--; };
    s.start(t); s.stop(end + .05);
  }
  function arp(fs, w, d, g, gap) { return fs.map(function (f, i) { return { w: w, f: f, d: d, g: g, t: i * gap }; }); }
  var R = {
    step: [{ k: 'lowpass', f: 260, d: .1, g: .6 }, { f: 2200, d: .04, g: .1 }],
    stepj: [{ k: 'lowpass', f: 520, d: .12, g: .45 }, { f: 3500, d: .07, g: .14 }],
    jump: [{ w: 'sine', f: 200, to: 480, d: .16, g: .18 }, { f: 900, to: 1800, d: .12, g: .12 }],
    land: [{ k: 'lowpass', f: 180, d: .2, g: .8 }, { w: 'sine', f: 90, to: 40, d: .18, g: .5 }],
    dodge: [{ f: 600, to: 2600, d: .28, g: .4, q: .8 }],
    swing: [{ f: 2200, to: 500, d: .16, g: .35 }],
    hit: [{ k: 'lowpass', f: 700, d: .12, g: .7 }, { w: 'square', f: 160, to: 50, d: .12, g: .22 }],
    die: [{ w: 'sawtooth', f: 220, to: 35, d: .6, g: .22 }, { k: 'lowpass', f: 300, d: .5, g: .4 }],
    hurt: [{ w: 'triangle', f: 300, to: 120, d: .22, g: .4 }, { k: 'lowpass', f: 500, d: .15, g: .4 }],
    shot: [{ k: 'highpass', f: 1200, d: .14, g: .8 }, { w: 'square', f: 140, to: 40, d: .12, g: .45 }, { k: 'lowpass', f: 250, d: .3, g: .5 }],
    empty: [{ w: 'square', f: 1800, to: 1700, d: .03, g: .2 }],
    reload: [{ w: 'square', f: 900, to: 500, d: .04, g: .2 }, { w: 'square', f: 600, to: 900, d: .05, g: .2, t: .5 }, { k: 'lowpass', f: 900, d: .06, g: .3, t: 1 }],
    relic: arp([1046, 1318, 1568, 2093], 'sine', .5, .2, .09),
    bosshit: [{ k: 'lowpass', f: 200, d: .3, g: 1 }, { w: 'sawtooth', f: 90, to: 35, d: .3, g: .4 }],
    bossatk: [{ k: 'lowpass', f: 400, to: 80, d: .5, g: .9 }, { w: 'sawtooth', f: 140, to: 50, d: .45, g: .3 }],
    bossintro: [{ w: 'sawtooth', f: 55, to: 28, d: 2, g: .5 }, { k: 'lowpass', f: 150, to: 60, d: 2, g: .9 }, { w: 'sine', f: 40, d: 2.5, g: .5 }],
    bossdown: [{ k: 'lowpass', f: 300, to: 40, d: 1.8, g: 1 }, { w: 'sawtooth', f: 200, to: 25, d: 1.6, g: .35 }],
    win: arp([523, 659, 784, 1046], 'triangle', .7, .25, .16),
    fail: [{ w: 'sawtooth', f: 300, to: 70, d: 1.2, g: .28 }, { k: 'lowpass', f: 200, d: 1, g: .4 }],
    ui: [{ w: 'sine', f: 700, to: 900, d: .06, g: .15 }],
    door: [{ k: 'lowpass', f: 140, to: 70, d: 1.4, g: .9 }, { w: 'sawtooth', f: 50, to: 38, d: 1.4, g: .22 }],
    drip: [{ w: 'sine', f: 1800, to: 900, d: .12, g: .15 }],
    bird: [{ w: 'sine', f: 2600, to: 3600, d: .08, g: .1 }, { w: 'sine', f: 3300, to: 2400, d: .1, g: .1, t: .12 }],
    trap: [{ f: 3000, to: 1200, d: .15, g: .5 }, { k: 'lowpass', f: 300, d: .12, g: .5 }],
    rumble: [{ k: 'lowpass', f: 90, d: 1.5, g: .5 }]
  };
  S.play = function (name, pan, gain) {
    try {
      if (!S.on || !R[name] || !ctx() || C.state !== 'running' || live > 26) return;
      var now = C.currentTime; if (last[name] && now - last[name] < .035) return; last[name] = now;
      R[name].forEach(function (o) { layer(o, pan || 0, gain || 1); });
    } catch (e) { /* a failed effect never stops the game or the music */ }
  };
  S.amb = function (n) {
    stage = n;
    if (S.wf) { var t = C.currentTime; S.wf.frequency.setTargetAtTime([380, 240, 150, 200][n] || 300, t, .5); S.wg.gain.setTargetAtTime([.05, .09, .07, .06][n] || .05, t, .5); }
  };
  S.tick = function (dt) {
    nt -= dt; if (nt > 0) return;
    var pan = Math.random() * 1.4 - .7;
    if (stage === 0) { S.play('bird', pan, .5 + Math.random() * .5); nt = 2 + Math.random() * 4; }
    else if (stage === 1) { S.play('drip', pan, .6 + Math.random() * .6); nt = .8 + Math.random() * 2; }
    else { S.play('rumble', pan, .8); nt = 4 + Math.random() * 4; }
  };
})();
