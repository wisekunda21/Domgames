/* DOM Games soundtrack: one player, a persistent shuffle bag, and no looping tracks. */
(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root && root.document) api.install(root);
})(typeof window === 'undefined' ? null : window, function () {
  'use strict';

  function unique(ids) { return Array.from(new Set(ids)); }
  function shuffle(ids, random) {
    var out = ids.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.min(i, Math.max(0, Math.floor(random() * (i + 1))));
      var swap = out[i]; out[i] = out[j]; out[j] = swap;
    }
    // Even a coincidental identity permutation must not become file-order playback.
    if (out.length > 1 && out.every(function (id, n) { return id === ids[n]; })) {
      var first = out[0]; out[0] = out[1]; out[1] = first;
    }
    return out;
  }

  class ShuffleBag {
    constructor(tracks, state, random) {
      this.ids = unique((tracks || []).map(function (track) {
        return typeof track === 'string' ? track : track && track.id;
      }).filter(function (id) { return typeof id === 'string' && id.length; }));
      this.random = random || Math.random;
      this.remaining = [];
      this.played = [];
      this.lastId = null;
      this.cycle = (state && state.cycle > 0) ? state.cycle : (state ? 1 : 0);
      var valid = state && state.version === 1 && Array.isArray(state.ids) && Array.isArray(state.remaining);
      if (valid) {
        var known = new Set(this.ids);
        this.lastId = typeof state.lastId === 'string' ? state.lastId : null;
        this.remaining = unique(state.remaining).filter(function (id) { return known.has(id); });
        var left = new Set(this.remaining);
        var played = Array.isArray(state.played) ? state.played : state.ids.filter(function (id) { return !left.has(id); });
        this.played = unique(played).filter(function (id) { return known.has(id) && !left.has(id); });
        var seen = new Set(this.played);
        // Newly added songs join the unfinished cycle before any already-heard song repeats.
        var additions = this.ids.filter(function (id) { return !left.has(id) && !seen.has(id); });
        if (additions.length) this.remaining = shuffle(this.remaining.concat(additions), this.random);
      }
    }
    // `skip` holds unplayable ids. History only changes when a song really starts.
    peek(skip) {
      if (!this.ids.length) return null;
      if (!this.remaining.length) {
        this.remaining = shuffle(this.ids, this.random);
        this.played = [];
        this.cycle++;
      }
      if (this.remaining.length > 1 && this.remaining[0] === this.lastId) {
        var j = 1 + Math.min(this.remaining.length - 2, Math.floor(this.random() * (this.remaining.length - 1)));
        var first = this.remaining[0]; this.remaining[0] = this.remaining[j]; this.remaining[j] = first;
      }
      var ok = id => !skip || !skip.has(id);
      var found = this.remaining.find(ok);
      if (found !== undefined) return found;
      // Everything left in this cycle is unplayable: offer a song from the next one.
      var others = this.ids.filter(id => ok(id) && id !== this.lastId);
      return others.length ? shuffle(others, this.random)[0] : null;
    }
    commit(id, nextCycle) {
      var index = this.remaining.indexOf(id);
      if (index < 0) {
        if (!nextCycle || this.ids.indexOf(id) < 0) return false;
        this.remaining = shuffle(this.ids.filter(other => other !== id), this.random);
        this.played = []; this.cycle++;
      } else this.remaining.splice(index, 1);
      if (this.played.indexOf(id) < 0) this.played.push(id);
      this.lastId = id;
      return true;
    }
    // A song that was offered but never played (autoplay blocked, page left) stays at the front of the
    // saved queue. A new visit mixes the unplayed songs again so it does not open with the same one.
    reshuffleUnplayed() {
      if (this.remaining.length < 2) return;
      var first = this.remaining[0];
      this.remaining = shuffle(this.remaining, this.random);
      if (this.remaining[0] === first) {
        var j = 1 + Math.min(this.remaining.length - 2, Math.floor(this.random() * (this.remaining.length - 1)));
        this.remaining[0] = this.remaining[j]; this.remaining[j] = first;
      }
    }
    take() { var id = this.peek(); if (id !== null) this.commit(id); return id; }
    snapshot() {
      return { version: 1, ids: this.ids.slice(), remaining: this.remaining.slice(), played: this.played.slice(), lastId: this.lastId, cycle: this.cycle };
    }
  }

  function read(storage, key) { try { return storage && storage.getItem(key); } catch (_) { return null; } }
  function write(storage, key, value) { try { if (storage) storage.setItem(key, value); } catch (_) { /* In-memory playback still works. */ } }
  function parse(value) { try { return value ? JSON.parse(value) : null; } catch (_) { return null; } }

  class MusicPlayer {
    constructor(options) {
      options = options || {};
      var ids = new Set();
      this.tracks = (options.tracks || []).filter(function (track) {
        if (!track || typeof track.id !== 'string' || !track.id || ids.has(track.id) || track.enabled === false ||
            track.status === 'pending_generation' || typeof track.src !== 'string' || !track.src) return false;
        ids.add(track.id); return true;
      });
      this.audio = options.audio || new Audio();
      this.audio.loop = false;
      this.audio.preload = 'metadata';
      this.audio.volume = 0.38; this.level = 0.38; this.gain = null;
      // iPhone and iPad ignore element volume (it stays 1). There, Web Audio sets the level instead.
      this.Context = this.audio.volume === 1 ? options.AudioContext || null : null;
      this.context = null;
      this.routed = false;
      this.storage = options.storage;
      this.storageKey = options.storageKey || 'dom-games-music-v1';
      this.resolveSrc = options.resolveSrc || function (track) { return track.src; };
      this.onChange = options.onChange || function () {};
      this.random = options.random || Math.random;
      this.bag = new ShuffleBag(this.tracks, parse(read(this.storage, this.storageKey)), this.random);
      this.enabled = read(this.storage, this.storageKey + ':enabled') !== 'false';
      this.active = false;
      this.gameId = null;
      this.candidate = null;
      this.sourceURL = '';
      this.started = false;
      this.revision = 0;
      this.playingPromise = null;
      this.failed = new Set();
      this.isHidden = options.isHidden || function () { return false; };
      this.isOffline = options.isOffline || function () { return false; };
      this.onPlaying = options.onPlaying || function () {};
      this.phase = 'idle';
      this.audio.addEventListener('playing', () => this._markPlaying());
      // Phone calls, Siri or unplugged headphones pause audio without asking us.
      this.audio.addEventListener('pause', () => {
        if (this.active && this.enabled && this.phase === 'playing' && this.audio.paused && !this.audio.ended) this._notify('blocked');
      });
      this.audio.addEventListener('ended', () => {
        if (!this.active || !this.enabled || !this.started || !this.candidate || !this.audio.ended) return;
        this.candidate = null; this.started = false; this.playingPromise = null;
        this._next();
      });
      this.audio.addEventListener('error', () => {
        // Source changes clear MediaError; an older queued event must not reject the new song.
        if (this.active && this.candidate && this.audio.error && this._matchesSource()) this._fail();
      });
    }
    // Call from inside play so a tap can start the context. The song is only routed through it once
    // it is running, because audio routed into a stopped context is silent.
    _level() {
      if (!this.Context) return Promise.resolve();
      try {
        if (!this.context) {
          this.context = new this.Context();
          this.context.onstatechange = () => {
            if (this.context.state === 'running') this._route();
            else if (this.routed && this.phase === 'playing') this.suspend();
          };
        }
        if (this.context.state === 'running') { this._route(); return Promise.resolve(); }
        var resumed = Promise.resolve(this.context.resume()).then(() => this._route(), () => {});
        // Safari can leave resume() pending for ever, so do not wait on it for long.
        return Promise.race([resumed, new Promise(done => setTimeout(done, 600))]);
      } catch (_) { this.Context = null; return Promise.resolve(); }
    }
    _route() {
      if (this.routed || !this.context || this.context.state !== 'running') return;
      try {
        var gain = this.context.createGain();
        gain.gain.value = this.level; this.gain = gain;
        gain.connect(this.context.destination);
        this.context.createMediaElementSource(this.audio).connect(gain);
        this.routed = true;
      } catch (_) { this.Context = null; }
    }
    _silent() { return this.routed && this.context.state !== 'running'; }
    // Additive: games may lower or raise the level; iPhone has no element volume, so the gain node is used.
    setVolume(v) { this.level = Math.max(0, Math.min(1, +v || 0)); if (this.gain) this.gain.gain.value = this.level; else if (!this.Context) this.audio.volume = this.level; }
    status() {
      return { active: this.active, enabled: this.enabled, status: this.phase,
        track: this.candidate, availableCount: this.tracks.length - this.failed.size, gameId: this.gameId };
    }
    _notify(phase) { if (phase) this.phase = phase; this.onChange(this.status()); }
    _save() { write(this.storage, this.storageKey, JSON.stringify(this.bag.snapshot())); }
    _refreshBag() {
      var saved = parse(read(this.storage, this.storageKey)) || this.bag.snapshot();
      this.bag = new ShuffleBag(this.tracks, saved, this.random);
    }
    // Another tab may have played the song this player was still waiting to start.
    _isStale() {
      if (this.started || !this.candidate) return false;
      this._refreshBag();
      var id = this.candidate.id, left = this.bag.remaining;
      return id === this.bag.lastId || (left.indexOf(id) < 0 && left.some(other => !this.failed.has(other)));
    }
    suspend() {
      if (!this.active || !this.enabled || !this.candidate) return;
      this.revision++; this.playingPromise = null; this.audio.pause();
      this._notify('blocked');
    }
    // Must call play() synchronously inside the tap, even if an earlier attempt is still pending.
    unlock() {
      if (!this.active || !this.enabled || !this.candidate || !this.audio.paused) return Promise.resolve(false);
      if (this.phase !== 'blocked' && this.phase !== 'loading') return Promise.resolve(false);
      this.revision++; this.playingPromise = null;
      return this.retry();
    }
    start(gameId) {
      if (this.active && this.gameId === gameId) return this.retry();
      this.stop();
      this.active = true;
      this.gameId = gameId || 'game';
      this.failed.clear();
      this.enabled = read(this.storage, this.storageKey + ':enabled') === null ? this.enabled :
        read(this.storage, this.storageKey + ':enabled') !== 'false';
      this._refreshBag();
      this.bag.reshuffleUnplayed();
      if (!this.enabled) { this._notify('muted'); return Promise.resolve(false); }
      return this._next();
    }
    stop() {
      this.revision++;
      this.active = false; this.gameId = null;
      this.candidate = null; this.started = false; this.playingPromise = null;
      this.sourceURL = '';
      this.audio.pause();
      try { this.audio.currentTime = 0; this.audio.removeAttribute('src'); this.audio.load(); } catch (_) {}
      this._notify('idle');
    }
    setEnabled(enabled) {
      this.enabled = !!enabled;
      write(this.storage, this.storageKey + ':enabled', String(this.enabled));
      if (!this.enabled) {
        this.revision++; this.playingPromise = null; this.audio.pause();
        this._notify(this.active ? 'muted' : 'idle');
        return Promise.resolve(false);
      }
      if (this.active) return this.retry();
      this._notify('idle'); return Promise.resolve(false);
    }
    retry() {
      if (!this.active || !this.enabled) return Promise.resolve(false);
      if (this.playingPromise) return this.playingPromise;
      if (this.phase === 'unavailable') this.failed.clear();
      if (this._isStale()) this.candidate = null;
      if (!this.candidate) return this._next();
      if (this.phase === 'playing' && !this.audio.paused) return Promise.resolve(true);
      return this._play();
    }
    _next() {
      if (!this.active || !this.enabled) return Promise.resolve(false);
      this._refreshBag();
      var id = this.bag.peek(this.failed);
      if (id === null) { this._notify('unavailable'); return Promise.resolve(false); }
      this.candidate = this.tracks.find(function (track) { return track.id === id; });
      this.started = false;
      this.revision++;
      this.audio.pause();
      this.audio.loop = false;
      this.sourceURL = this.resolveSrc(this.candidate);
      this.audio.src = this.sourceURL;
      this._save(); // A blocked autoplay retains this same unconsumed candidate.
      return this._play();
    }
    _play() {
      var revision = this.revision;
      if (this.isHidden()) { this._notify('blocked'); return Promise.resolve(false); }
      this._notify('loading');
      var level = this._level();
      var attempt;
      try { attempt = this.audio.play(); } catch (error) { attempt = Promise.reject(error); }
      var pending = Promise.resolve(attempt).then(() => level).then(() => {
        if (revision !== this.revision || !this.active || !this.enabled) return false;
        if (this._silent()) { this.suspend(); return false; }
        this._markPlaying();
        return true;
      }).catch(error => {
        if (revision !== this.revision || !this.active || !this.enabled) return false;
        if (error && (error.name === 'NotAllowedError' || error.name === 'AbortError')) this._notify('blocked');
        else this._fail();
        return false;
      }).finally(() => { if (this.playingPromise === pending) this.playingPromise = null; });
      this.playingPromise = pending;
      return pending;
    }
    _markPlaying() {
      if (!this.active || !this.enabled || !this.candidate || this.audio.paused || !this._matchesSource() ||
          (typeof this.audio.readyState === 'number' && this.audio.readyState < 3)) return;
      if (this.isHidden()) { this.suspend(); return; }
      if (this._silent()) return;
      if (this.phase !== 'playing') this.onPlaying();
      if (!this.started) {
        this._refreshBag();
        var left = this.bag.remaining;
        this.bag.commit(this.candidate.id, left.length > 0 && left.every(other => this.failed.has(other)));
        this.started = true;
        this._save();
      }
      this._notify('playing');
    }
    _matchesSource() {
      var source = this.audio.currentSrc || this.audio.src;
      return source === this.sourceURL;
    }
    _fail() {
      if (!this.candidate) return;
      this.failed.add(this.candidate.id);
      this.revision++; this.audio.pause(); this.playingPromise = null;
      // A missing file is not marked as heard; the next game retries it.
      this.candidate = null; this.started = false;
      // With no connection every file would fail, so stop at the first one.
      if (this.isOffline()) { this._notify('unavailable'); return; }
      this._next();
    }
  }

  function install(win) {
    if (win.DOMMusic) return;
    var doc = win.document, script = doc.currentScript;
    var rootURL = new URL('.', script.src);
    var manifestURL = new URL('assets/music/tracks.json', rootURL);
    var storageKey = 'dom-games-music-v1:' + rootURL.pathname;
    var ownerKey = storageKey + ':owner', tabId = Math.random().toString(36).slice(2);
    var storage;
    try { storage = win.localStorage; } catch (_) { try { storage = win.sessionStorage; } catch (_) {} }
    // data-quiet: no "Tap for music" button; music starts silently on the visitor's first tap, click or key press.
    var quiet = script.dataset.quiet !== undefined;
    var player = null, activeGame = null, loadError = false;
    var state = { active: false, enabled: read(storage, storageKey + ':enabled') !== 'false', status: 'idle', track: null, availableCount: 0 };

    var style = doc.createElement('style');
    style.textContent = '[data-dom-music-toggle]{text-transform:uppercase;white-space:nowrap}' +
      '#dom-music-float{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 64px);transform:translateX(-50%);' +
      'z-index:2147483000;min-height:44px;padding:10px 22px;border:2px solid #fff;border-radius:999px;background:#0b7a43;' +
      'color:#fff;font:700 14px system-ui,sans-serif;letter-spacing:.06em;box-shadow:0 6px 24px rgba(0,0,0,.55);' +
      'touch-action:manipulation;cursor:pointer;pointer-events:auto}#dom-music-float[hidden]{display:none!important}';
    (doc.head || doc.documentElement).appendChild(style);
    var float = doc.createElement('button');
    float.type = 'button'; float.id = 'dom-music-float'; float.hidden = true;
    float.setAttribute('data-dom-music-toggle', '');
    doc.body.appendChild(float);

    function render(next) {
      if (next) state = next;
      // Visible in every game while the browser is waiting for a tap, even in full screen.
      float.hidden = quiet || !(state.active && state.enabled && state.status === 'blocked');
      var host = doc.fullscreenElement || doc.body;
      if (float.parentNode !== host) host.appendChild(float);
      doc.querySelectorAll('[data-dom-music-toggle]').forEach(function (button) {
        var label = !state.enabled ? 'Music: off' : state.status === 'blocked' ? (quiet ? 'Music: on' : 'Tap for music') :
          state.status === 'unavailable' ? 'Music unavailable' : state.status === 'loading' ? 'Music: loading' : 'Music: on';
        button.textContent = label;
        button.setAttribute('aria-pressed', String(state.enabled));
        button.title = state.track ? 'Now playing: ' + (state.track.title || state.track.id) :
          state.availableCount ? 'Shuffle ' + state.availableCount + ' available songs without repeats' : 'Game soundtrack';
      });
      doc.dispatchEvent(new CustomEvent('dommusicchange', { detail: state }));
    }
    var api = win.DOMMusic = {
      start: function (gameId) {
        activeGame = gameId;
        if (player) return player.start(gameId);
        render(Object.assign({}, state, { active: true, status: loadError ? 'unavailable' : 'loading' }));
        return ready;
      },
      stop: function () { activeGame = null; if (player) player.stop(); else render(Object.assign({}, state, { active: false, status: 'idle' })); },
      setEnabled: function (enabled) {
        if (player) return player.setEnabled(enabled);
        write(storage, storageKey + ':enabled', String(!!enabled));
        render(Object.assign({}, state, { enabled: !!enabled }));
      },
      status: function () { return Object.assign({}, state); },
      setVolume: function (v) { if (player) player.setVolume(v); }
    };
    var ready = fetch(manifestURL.href, { cache: 'no-cache' }).then(function (response) {
      if (!response.ok) throw new Error('Soundtrack manifest is unavailable');
      return response.json();
    }).then(function (manifest) {
      if (!manifest || !Array.isArray(manifest.tracks)) throw new Error('Invalid soundtrack manifest');
      player = new MusicPlayer({ tracks: manifest.tracks, storage: storage, storageKey: storageKey,
        AudioContext: win.AudioContext || win.webkitAudioContext,
        isHidden: function () { return doc.visibilityState === 'hidden'; },
        isOffline: function () { return win.navigator.onLine === false; },
        onPlaying: function () { write(storage, ownerKey, tabId + ':' + Date.now()); },
        resolveSrc: function (track) { return new URL(track.src, manifestURL).href; }, onChange: render });
      render(player.status());
      if (activeGame) return player.start(activeGame);
      return true;
    }).catch(function (error) {
      loadError = true;
      console.warn('DOM Games music:', error.message);
      render(Object.assign({}, state, { status: activeGame ? 'unavailable' : 'idle' }));
      return false;
    });
    api.ready = ready;

    function onToggle(event) { return event.target.closest && event.target.closest('[data-dom-music-toggle]'); }
    doc.addEventListener('click', function (event) {
      if (!onToggle(event)) return;
      if (player && (state.status === 'blocked' || state.status === 'unavailable') && state.enabled) player.retry();
      else api.setEnabled(!state.enabled);
    });
    // Touch screens only grant audio permission on release (pointerup/touchend/click), not on press.
    // Capture phase, so game controls that stop or cancel events cannot swallow the tap.
    function unlock(event) {
      if (!onToggle(event) && player && activeGame) player.unlock();
    }
    ['pointerup', 'touchend', 'mousedown', 'click', 'keydown'].forEach(function (name) {
      win.addEventListener(name, unlock, { capture: true, passive: true });
    });
    // Leaving the tab or app pauses. Nothing restarts until the player taps.
    doc.addEventListener('visibilitychange', function () {
      if (doc.visibilityState === 'hidden' && player) player.suspend();
    });
    // Only one tab may be audible, and the mute choice is shared.
    win.addEventListener('storage', function (event) {
      if (!player) return;
      if (event.key === ownerKey) player.suspend();
      else if (event.key === storageKey + ':enabled') player.setEnabled(event.newValue !== 'false');
    });
    win.addEventListener('pagehide', function () { if (player) player.stop(); });
    win.addEventListener('pageshow', function (event) {
      if (event.persisted && activeGame && player) player.start(activeGame);
    });
    render(state);
    if (script.dataset.game) api.start(script.dataset.game);
  }

  return { ShuffleBag: ShuffleBag, MusicPlayer: MusicPlayer, install: install };
});
