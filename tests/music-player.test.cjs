'use strict';

const nodeTest = require('node:test');
const assert = require('node:assert/strict');
const { ShuffleBag, MusicPlayer } = require('../music-player.js');

// Exercise both the supplied-originals state and the complete vocal soundtrack.
for (const trackCount of [7, 19]) {
const test = (name, body) => nodeTest(trackCount + '-track playlist: ' + name, body);
const ids = Array.from({ length: trackCount }, (_, i) => 'track-' + (i + 1));

function seeded(seed) {
  return function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function takeMany(bag, count) {
  return Array.from({ length: count }, () => bag.take());
}

test('every complete cycle plays each track once, without a boundary repeat', () => {
  const bag = new ShuffleBag(ids, null, seeded(403));
  let previous = null;
  for (let cycle = 0; cycle < 250; cycle++) {
    const played = takeMany(bag, ids.length);
    assert.equal(new Set(played).size, ids.length, 'a track repeated inside a cycle');
    assert.deepEqual([...played].sort(), [...ids].sort());
    if (previous !== null) assert.notEqual(played[0], previous, 'cycle boundary repeated');
    previous = played.at(-1);
  }
});

test('selection is shuffled rather than tied to manifest order', () => {
  const firstTracks = new Set();
  for (let seed = 1; seed <= 24; seed++) {
    const played = takeMany(new ShuffleBag(ids, null, seeded(seed * 7321)), ids.length);
    assert.notDeepEqual(played, ids);
    firstTracks.add(played[0]);
  }
  assert.ok(firstTracks.size > 5, 'independent shuffles should choose different opening songs');
});

test('a restored shuffle continues unplayed songs across game/page changes', () => {
  const before = new ShuffleBag(ids, null, seeded(91));
  const played = takeMany(before, 3);
  const saved = JSON.parse(JSON.stringify(before.snapshot()));
  const restored = new ShuffleBag(ids, saved, seeded(23));
  const rest = takeMany(restored, ids.length - played.length);
  assert.equal(new Set([...played, ...rest]).size, ids.length);
  assert.deepEqual([...played, ...rest].sort(), [...ids].sort());
  assert.notEqual(restored.take(), rest.at(-1));
});

test('restoring after the final song starts a fresh cycle without repeating it', () => {
  const before = new ShuffleBag(ids, null, seeded(172));
  const played = takeMany(before, ids.length);
  const restored = new ShuffleBag(ids, before.snapshot(), seeded(404));
  const next = takeMany(restored, ids.length);
  assert.notEqual(next[0], played.at(-1));
  assert.equal(new Set(next).size, ids.length);
});

test('removing tracks and adding new tracks preserves the unplayed portion of a cycle', () => {
  const original = new ShuffleBag(ids, null, seeded(29));
  const played = takeMany(original, 3);
  const removed = ids.find(id => !played.includes(id));
  const changedIds = ids.filter(id => id !== removed).concat('new-track');
  const restored = new ShuffleBag(changedIds, original.snapshot(), seeded(88));
  const remaining = takeMany(restored, ids.length - played.length);
  assert.equal(new Set(remaining).size, ids.length - played.length);
  assert.ok(remaining.includes('new-track'));
  assert.ok(!remaining.includes(removed));
  assert.ok(remaining.every(id => !played.includes(id)));
});

test('snapshots are independent copies and cannot mutate a live queue', () => {
  const bag = new ShuffleBag(ids, null, seeded(15));
  const saved = bag.snapshot();
  saved.ids.length = 0;
  saved.remaining.length = 0;
  assert.equal(new Set(takeMany(bag, ids.length)).size, ids.length);
});

test('peeking and retrying never consume a song before playback starts', () => {
  const bag = new ShuffleBag(ids, null, seeded(307));
  const candidate = bag.peek();
  assert.equal(bag.peek(), candidate);
  assert.equal(bag.snapshot().remaining.length, ids.length);
  assert.equal(bag.commit(candidate), true);
  assert.equal(bag.commit(candidate), false);
  assert.equal(bag.snapshot().remaining.length, ids.length - 1);
  assert.notEqual(bag.peek(), candidate);
});

test('malformed saved queues never inject unknown IDs or duplicate plays', () => {
  const bad = {
    version: 1,
    ids,
    remaining: ['track-2', 'track-2', 'unknown-track', ...ids.slice(2)],
    played: ['track-1'],
    lastId: 'track-1'
  };
  const bag = new ShuffleBag(ids, bad, seeded(501));
  const played = takeMany(bag, ids.length - 1);
  assert.equal(new Set(played).size, ids.length - 1);
  assert.ok(played.every(id => ids.includes(id)));
  assert.ok(!played.includes('track-1'));
});

test('empty and single-track lists have safe, finite behavior', () => {
  assert.equal(new ShuffleBag([], null, seeded(1)).take(), null);
  const only = new ShuffleBag(['only'], null, seeded(1));
  assert.deepEqual(takeMany(only, 3), ['only', 'only', 'only']);
});

class FakeStorage {
  constructor() { this.data = new Map(); }
  getItem(key) { return this.data.get(key) ?? null; }
  setItem(key, value) { this.data.set(key, String(value)); }
  removeItem(key) { this.data.delete(key); }
}

class FakeAudio extends EventTarget {
  constructor() {
    super();
    this._src = '';
    this.currentTime = 0;
    this.ended = false;
    this.paused = true;
    this.mode = 'play';
    this.error = null;
    this.readyState = 0;
    this.playCalls = 0;
    this.pauseCalls = 0;
    this.srcHistory = [];
    this.loop = false;
    this.pendingPlays = [];
  }
  get src() { return this._src; }
  set src(value) {
    this._src = value;
    this.ended = false;
    this.currentTime = 0;
    this.paused = true;
    this.error = null;
    this.readyState = 0;
    if (value) this.srcHistory.push(value);
  }
  get currentSrc() { return this.src; }
  play() {
    this.playCalls++;
    if (this.mode === 'blocked') {
      const error = new Error('A user gesture is required');
      error.name = 'NotAllowedError';
      return Promise.reject(error);
    }
    if (this.mode === 'missing') {
      const error = new Error('Audio file is unavailable');
      error.name = 'NotSupportedError';
      return Promise.reject(error);
    }
    if (this.mode === 'pending') {
      return new Promise(resolve => this.pendingPlays.push(resolve));
    }
    this.paused = false;
    this.ended = false;
    this.readyState = 4;
    this.dispatchEvent(new Event('playing'));
    return Promise.resolve();
  }
  pause() { this.paused = true; this.pauseCalls++; }
  load() { this.paused = true; this.ended = false; this.readyState = 0; this.error = null; }
  removeAttribute(name) { if (name === 'src') this._src = ''; }
  finish() {
    this.paused = true;
    this.ended = true;
    this.dispatchEvent(new Event('ended'));
  }
}

const fixtureTracks = ids.map(id => ({ id, title: id, src: id + '.mp3' }));
const settle = () => new Promise(resolve => setImmediate(resolve));

function fixture(overrides = {}) {
  const audio = new FakeAudio();
  const storage = new FakeStorage();
  const player = new MusicPlayer({ tracks: fixtureTracks, audio, storage, random: seeded(891), ...overrides });
  return { player, audio, storage };
}

test('one audio element automatically plays the full pool and the next cycle', async () => {
  const { player, audio } = fixture();
  await player.start('soccer');
  const played = [player.status().track.id];
  for (let index = 1; index < ids.length + 1; index++) {
    audio.finish();
    await settle();
    played.push(player.status().track.id);
  }
  assert.equal(audio.srcHistory.length, ids.length + 1);
  assert.equal(new Set(played.slice(0, ids.length)).size, ids.length);
  assert.notEqual(played[ids.length - 1], played[ids.length]);
  assert.equal(audio.loop, false);
  player.stop();
});

test('stopping a game unloads music and ignores a late ended event', async () => {
  const { player, audio } = fixture();
  await player.start('soccer');
  const first = player.status().track.id;
  const before = audio.playCalls;
  player.stop();
  assert.equal(player.status().active, false);
  assert.equal(audio.paused, true);
  assert.equal(audio.src, '');
  audio.finish();
  await settle();
  assert.equal(audio.playCalls, before);
  await player.start('chase');
  assert.notEqual(player.status().track.id, first);
  player.stop();
});

test('blocked autoplay retries the same song and consumes it exactly once', async () => {
  const { player, audio, storage } = fixture();
  audio.mode = 'blocked';
  await player.start('fight');
  const candidate = player.status().track.id;
  await player.retry();
  assert.equal(player.status().track.id, candidate);
  audio.mode = 'play';
  await player.retry();
  assert.equal(player.status().track.id, candidate);
  player.stop();
  const restored = fixture({ storage });
  const remaining = [];
  for (let i = 0; i < ids.length - 1; i++) {
    await restored.player.start('game-' + i);
    remaining.push(restored.player.status().track.id);
    restored.player.stop();
  }
  assert.equal(new Set(remaining).size, ids.length - 1);
  assert.ok(!remaining.includes(candidate));
});

test('game changes and reconstructed players share one saved shuffle sequence', async () => {
  const storage = new FakeStorage();
  const played = [];
  for (let index = 0; index < ids.length; index++) {
    const { player, audio } = fixture({ storage });
    await player.start(index % 2 ? 'fight' : 'soccer');
    played.push(player.status().track.id);
    player.stop();
    assert.equal(audio.paused, true);
  }
  assert.equal(new Set(played).size, ids.length);
  const { player } = fixture({ storage });
  await player.start('heist');
  assert.notEqual(player.status().track.id, played.at(-1));
  player.stop();
});

test('disabled songs are excluded from the playable shuffle', async () => {
  const tracks = [
    ...fixtureTracks.slice(0, 5),
    ...fixtureTracks.slice(5).map(track => ({ ...track, enabled: false }))
  ];
  const { player, audio } = fixture({ tracks });
  await player.start('chase');
  const played = [player.status().track.id];
  for (let index = 1; index < 5; index++) {
    audio.finish();
    await settle();
    played.push(player.status().track.id);
  }
  assert.equal(player.status().availableCount, 5);
  assert.equal(new Set(played).size, 5);
  assert.ok(played.every(id => ids.slice(0, 5).includes(id)));
  player.stop();
});

test('playlist expansion retains songs already heard in the current cycle', async () => {
  const storage = new FakeStorage();
  const before = fixture({ storage, tracks: fixtureTracks.slice(0, trackCount === 19 ? 7 : 3) });
  await before.player.start('soccer');
  const first = before.player.status().track.id;
  before.player.stop();
  const after = fixture({ storage, tracks: fixtureTracks });
  await after.player.start('fight');
  const remaining = [after.player.status().track.id];
  for (let index = 1; index < ids.length - 1; index++) {
    after.audio.finish();
    await settle();
    remaining.push(after.player.status().track.id);
  }
  assert.equal(new Set([first, ...remaining]).size, ids.length);
  after.player.stop();
});

test('muting pauses the current song and enabling resumes without consuming another', async () => {
  const { player, audio } = fixture();
  await player.setEnabled(false);
  await player.start('soccer');
  assert.equal(audio.playCalls, 0);
  await player.setEnabled(true);
  const first = player.status().track.id;
  await player.setEnabled(false);
  assert.equal(audio.paused, true);
  await player.setEnabled(true);
  assert.equal(player.status().track.id, first);
  audio.finish();
  await settle();
  assert.notEqual(player.status().track.id, first);
  player.stop();
});

test('a pending play resolving after exit cannot restart or consume a track', async () => {
  const { player, audio, storage } = fixture();
  audio.mode = 'pending';
  const starting = player.start('fight');
  assert.equal(audio.pendingPlays.length, 1);
  player.stop();
  audio.pendingPlays[0]();
  await starting;
  assert.equal(player.status().active, false);
  assert.equal(audio.paused, true);
  const saved = JSON.parse(storage.getItem('dom-games-music-v1'));
  assert.equal(saved.played.length, 0);
});

test('unavailable audio files are attempted at most once per session', async () => {
  const { player, audio } = fixture();
  audio.mode = 'missing';
  await player.start('heist');
  await settle();
  assert.equal(audio.playCalls, ids.length);
  assert.equal(player.status().availableCount, 0);
  assert.equal(player.status().status, 'unavailable');
  player.stop();
});

test('denied browser storage preserves an in-memory shuffle without crashing', async () => {
  const storage = {
    getItem() { throw new Error('SecurityError'); },
    setItem() { throw new Error('QuotaExceededError'); }
  };
  const { player, audio } = fixture({ storage });
  await player.start('chase');
  const played = [player.status().track.id];
  for (let index = 1; index < ids.length; index++) {
    audio.finish();
    await settle();
    played.push(player.status().track.id);
  }
  assert.equal(new Set(played).size, ids.length);
  player.stop();
});

test('stale native playing and error events cannot consume or skip a new candidate', async () => {
  const { player, audio, storage } = fixture();
  await player.start('soccer');
  const first = player.status().track.id;
  audio.mode = 'pending';
  const starting = player.start('fight');
  const candidate = player.status().track.id;
  assert.notEqual(candidate, first);
  audio.dispatchEvent(new Event('playing'));
  audio.dispatchEvent(new Event('error'));
  const saved = JSON.parse(storage.getItem('dom-games-music-v1'));
  assert.deepEqual(saved.played, [first]);
  assert.equal(player.status().track.id, candidate);
  assert.equal(player.status().availableCount, ids.length);
  assert.equal(audio.playCalls, 2);
  audio.paused = false;
  audio.readyState = 4;
  audio.dispatchEvent(new Event('playing'));
  audio.pendingPlays[0]();
  await starting;
  assert.deepEqual(JSON.parse(storage.getItem('dom-games-music-v1')).played, [first, candidate]);
  player.stop();
});

}

// Regressions found in the final browser audit (December 2026).
function rig(extra) {
  const data = new Map(), listeners = {};
  const audio = { paused: true, ended: false, readyState: 4, src: '', error: null, plays: 0, allow: true,
    addEventListener(n, f) { listeners[n] = f; }, removeAttribute() { this.src = ''; }, load() {}, pause() { this.paused = true; },
    play() { this.plays++; if (!this.allow) return Promise.reject(Object.assign(new Error(), { name: 'NotAllowedError' })); this.paused = false; return Promise.resolve(); } };
  const storage = { getItem: k => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) };
  const tracks = Array.from({ length: 19 }, (_, i) => ({ id: 't' + i, src: 't' + i + '.mp3' }));
  return { audio, storage, listeners, tracks, player: new MusicPlayer(Object.assign({ tracks, audio, storage }, extra)) };
}
nodeTest('a tap while a blocked attempt is still pending calls play() again', async () => {
  const r = rig(); r.audio.allow = false;
  const first = r.player.start('g'); const id = r.player.candidate.id;
  r.audio.allow = true; await r.player.unlock(); await first;
  assert.equal(r.audio.plays, 2); assert.equal(r.player.phase, 'playing'); assert.equal(r.player.candidate.id, id);
});
nodeTest('hiding the page pauses, and only a tap resumes the same song', async () => {
  let hidden = false; const r = rig({ isHidden: () => hidden });
  await r.player.start('g'); const id = r.player.candidate.id;
  hidden = true; r.player.suspend();
  assert.ok(r.audio.paused); hidden = false; assert.equal(r.audio.plays, 1); assert.equal(r.player.phase, 'blocked');
  await r.player.unlock(); assert.equal(r.player.candidate.id, id); assert.ok(!r.audio.paused);
});
nodeTest('being offline keeps the shuffle history', async () => {
  let offline = false; const r = rig({ isOffline: () => offline });
  await r.player.start('g'); r.player.stop();
  const before = r.player.bag.snapshot();
  offline = true; r.audio.allow = false;
  r.audio.play = () => Promise.reject(new Error('network'));
  await r.player.start('h');
  assert.equal(r.player.phase, 'unavailable'); assert.deepEqual(r.player.bag.played, before.played); assert.equal(r.player.bag.cycle, 1);
});
nodeTest('the cycle number is saved and advances after 19 songs', () => {
  const bag = new ShuffleBag(Array.from({ length: 19 }, (_, i) => 'x' + i));
  for (let i = 0; i < 19; i++) bag.take();
  assert.equal(bag.snapshot().cycle, 1); bag.take(); assert.equal(bag.snapshot().cycle, 2);
});

function fakeContext(works) {
  const made = [];
  class C {
    constructor() { this.state = 'suspended'; this.sources = 0; this.gains = []; made.push(this); }
    resume() { if (works) this.state = 'running'; return Promise.resolve(); }
    createGain() { const g = { gain: { value: 1 }, connect() {} }; this.gains.push(g); return g; }
    createMediaElementSource() { this.sources++; return { connect() {} }; }
  }
  return { C, made };
}
function iosRig(works) {
  const f = fakeContext(works), r = rig();
  Object.defineProperty(r.audio, 'volume', { get: () => 1, set: () => {} });
  r.player = new MusicPlayer({ tracks: r.tracks, audio: r.audio, storage: r.storage, AudioContext: f.C });
  return Object.assign(r, f);
}
nodeTest('where element volume is ignored, one gain node lowers the music', async () => {
  const r = iosRig(true); await r.player.start('a'); r.player.stop(); await r.player.start('b');
  assert.equal(r.made.length, 1); assert.equal(r.made[0].sources, 1); assert.equal(r.made[0].gains[0].gain.value, 0.38);
});
nodeTest('a context that will not start never swallows the music', async () => {
  const r = iosRig(false); await r.player.start('a');
  assert.equal(r.player.routed, false); assert.equal(r.player.phase, 'playing');
});
nodeTest('an interrupted context asks for a tap instead of playing silently', async () => {
  const r = iosRig(true); await r.player.start('a');
  r.made[0].state = 'interrupted'; r.made[0].onstatechange();
  assert.equal(r.player.phase, 'blocked'); assert.ok(r.audio.paused);
  await r.player.unlock(); assert.equal(r.player.phase, 'playing');
});
