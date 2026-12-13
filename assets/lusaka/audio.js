/* Original synthesized effects. The silent HTMLAudio loop is an iOS playback-session workaround,
   not a soundtrack. DOMMusic remains the only music player. */
export class CityAudio {
  constructor(settings) {
    this.settings = settings;
    this.context = null;
    this.voices = [];
    this.lastStep = 0;
    this.engine = null;
    this.siren = null;
    this.ambientTimer = 0;
    this.worldHour = 17 + 1 / 3;
    this.speechToken = 0;
    this.available = false;
    this.silent = null;
    this.voiceNames = {};
    this.loadVoices();
    if (window.speechSynthesis) {
      if (typeof window.speechSynthesis.addEventListener === "function") {
        window.speechSynthesis.addEventListener("voiceschanged", () =>
          this.loadVoices(),
        );
      } else {
        window.speechSynthesis.onvoiceschanged = () => this.loadVoices();
      }
    }
  }
  loadVoices() {
    try {
      this.voices = window.speechSynthesis
        ? window.speechSynthesis
            .getVoices()
            .filter((v) => /^en\b/i.test(v.lang))
        : [];
      this.available = this.voices.length > 0;
    } catch (error) {
      this.voices = [];
      this.available = false;
    }
  }
  unlock() {
    try {
      if (!this.silent) {
        const sampleCount = 8000,
          data = new Uint8Array(44 + sampleCount),
          v = new DataView(data.buffer);
        const word = (at, text) => {
          for (let i = 0; i < text.length; i++)
            data[at + i] = text.charCodeAt(i);
        };
        word(0, "RIFF");
        v.setUint32(4, 36 + sampleCount, true);
        word(8, "WAVEfmt ");
        v.setUint32(16, 16, true);
        v.setUint16(20, 1, true);
        v.setUint16(22, 1, true);
        v.setUint32(24, 8000, true);
        v.setUint32(28, 8000, true);
        v.setUint16(32, 1, true);
        v.setUint16(34, 8, true);
        word(36, "data");
        v.setUint32(40, sampleCount, true);
        data.fill(128, 44);
        this.silent = new Audio(
          URL.createObjectURL(new Blob([data], { type: "audio/wav" })),
        );
        this.silent.loop = true;
        this.silent.volume = 0.01;
        this.silent.setAttribute("playsinline", "");
      }
      const playback = this.silent.play();
      if (playback && playback.catch) playback.catch(() => {});
      if (!this.context) {
        const Context = window.AudioContext || window.webkitAudioContext;
        if (!Context) return;
        this.context = new Context();
        this.master = this.context.createGain();
        this.master.connect(this.context.destination);
        this.noise = this.context.createBuffer(
          1,
          this.context.sampleRate,
          this.context.sampleRate,
        );
        const data = this.noise.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      }
      if (this.context.state === "suspended")
        this.context.resume().catch(() => {});
      this.apply();
      this.loadVoices();
    } catch (error) {
      /* Every effect is optional. */
    }
  }
  apply() {
    if (this.master)
      this.master.gain.value = this.settings.master * this.settings.effects;
    if (window.DOMMusic && DOMMusic.setVolume)
      DOMMusic.setVolume(this.settings.music * this.settings.master);
    if (!this.settings.voiceOn) this.cancelVoice();
  }
  tone(frequency, duration, volume, type, end) {
    if (!this.context || this.context.state !== "running") return;
    try {
      const c = this.context,
        t = c.currentTime,
        o = c.createOscillator(),
        g = c.createGain();
      o.type = type || "sine";
      o.frequency.setValueAtTime(frequency, t);
      if (end)
        o.frequency.exponentialRampToValueAtTime(
          Math.max(15, end),
          t + duration,
        );
      g.gain.setValueAtTime(volume, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
      o.connect(g);
      g.connect(this.master);
      o.start(t);
      o.stop(t + duration + 0.02);
    } catch (error) {}
  }
  hiss(duration, volume, cutoff) {
    if (!this.context || this.context.state !== "running") return;
    try {
      const c = this.context,
        t = c.currentTime,
        n = c.createBufferSource(),
        g = c.createGain(),
        f = c.createBiquadFilter();
      n.buffer = this.noise;
      f.type = "lowpass";
      f.frequency.value = cutoff || 1200;
      g.gain.setValueAtTime(volume, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
      n.connect(f);
      f.connect(g);
      g.connect(this.master);
      n.start(t);
      n.stop(t + duration + 0.01);
    } catch (error) {}
  }
  play(name, variant) {
    const sounds = {
      pistol: () => {
        this.hiss(0.15, 0.65, 3500);
        this.tone(170, 0.17, 0.4, "sawtooth", 35);
      },
      shotgun: () => {
        this.hiss(0.28, 0.9, 2200);
        this.tone(95, 0.3, 0.6, "sawtooth", 24);
      },
      rifle: () => {
        this.hiss(0.09, 0.5, 4200);
        this.tone(210, 0.1, 0.25, "square", 60);
      },
      reload: () => {
        this.hiss(0.07, 0.25, 5000);
        setTimeout(() => this.hiss(0.1, 0.3, 2200), 300);
      },
      punch: () => {
        this.hiss(0.12, 0.38, 600);
        this.tone(105, 0.12, 0.2, "sine", 40);
      },
      hit: () => this.hiss(0.15, 0.5, 750),
      cash: () => {
        this.tone(660, 0.12, 0.15);
        setTimeout(() => this.tone(990, 0.15, 0.12), 80);
      },
      door: () => {
        this.tone(180, 0.12, 0.12, "triangle", 75);
        this.hiss(0.08, 0.15, 800);
      },
      horn: () => {
        this.tone(330, 0.55, 0.17, "sawtooth");
        this.tone(390, 0.55, 0.12, "sawtooth");
      },
      step: () =>
        this.hiss(
          0.045,
          variant === "dirt" ? 0.09 : 0.12,
          variant === "dirt" ? 900 : 2100,
        ),
      jump: () => this.tone(100, 0.1, 0.08, "triangle", 180),
      land: () => this.hiss(0.1, 0.18, 650),
      select: () => this.tone(520, 0.07, 0.08, "sine"),
      fail: () => {
        this.tone(220, 0.6, 0.17, "triangle", 70);
      },
      success: () => {
        [440, 554, 660].forEach((f, i) =>
          setTimeout(() => this.tone(f, 0.35, 0.1), i * 100),
        );
      },
      glass: () => this.hiss(0.3, 0.35, 6000),
    };
    if (sounds[name]) sounds[name]();
  }
  continuous(speed, wanted, dt, district) {
    if (!this.context || this.context.state !== "running") return;
    try {
      if (!this.engine) {
        const c = this.context;
        this.engine = c.createOscillator();
        this.engine.type = "sawtooth";
        this.engineGain = c.createGain();
        this.engine.connect(this.engineGain);
        this.engineGain.connect(this.master);
        this.engine.start();
        this.siren = c.createOscillator();
        this.sirenGain = c.createGain();
        this.siren.connect(this.sirenGain);
        this.sirenGain.connect(this.master);
        this.siren.start();
      }
      this.engine.frequency.value = 38 + Math.abs(speed) * 3.5;
      this.engineGain.gain.value =
        speed === null ? 0 : 0.035 + Math.min(0.06, Math.abs(speed) * 0.002);
      this.siren.frequency.value =
        620 + Math.sin(this.context.currentTime * 5) * 210;
      this.sirenGain.gain.value = wanted ? Math.min(0.06, wanted * 0.016) : 0;
      this.worldHour = (this.worldHour + dt / 360) % 24;
      const night = this.worldHour >= 19 || this.worldHour < 6;
      this.ambientTimer += dt;
      if (this.ambientTimer > 3) {
        this.ambientTimer = 0;
        this.hiss(0.8, 0.012, district === "market" ? 1700 : 500);
        if (night) {
          this.hiss(0.25, 0.01, 5400);
          this.tone(2200 + Math.random() * 500, 0.08, 0.008, "sine");
        } else if (district === "park" || district === "town")
          this.tone(1100 + Math.random() * 600, 0.14, 0.014, "sine", 1900);
      }
    } catch (error) {}
  }
  speak(text, speaker, profile) {
    if (
      !this.settings.voiceOn ||
      !this.settings.voice ||
      !("speechSynthesis" in window)
    )
      return;
    this.loadVoices();
    if (!this.voices.length) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      let hash = 0;
      for (let i = 0; i < speaker.length; i++)
        hash += speaker.charCodeAt(i) * (i + 1);
      utterance.voice =
        this.voices[(profile ? profile.index : hash) % this.voices.length];
      utterance.pitch = profile ? profile.pitch : 0.88 + (hash % 6) * 0.055;
      utterance.rate = profile ? profile.rate : 0.88 + (hash % 4) * 0.055;
      utterance.volume = Math.max(
        0,
        Math.min(1, this.settings.voice * this.settings.master),
      );
      utterance.onerror = () => {};
      window.speechSynthesis.speak(utterance);
    } catch (error) {}
  }
  cancelVoice() {
    try {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    } catch (error) {}
  }
  hold() {
    if (this.engineGain) this.engineGain.gain.value = 0;
    if (this.sirenGain) this.sirenGain.gain.value = 0;
  }
  stop() {
    this.cancelVoice();
    this.hold();
    if (this.silent) this.silent.pause();
  }
}
