// DOM Games – 3D Soccer (Three.js)
// Put this file in the "js" folder of your Domgames repo

let scene, camera, renderer;
let ball, players = [];
let keys = {};
let gameStarted = false;
let score = { home: 0, away: 0 };
let goalTimer = 0;               // counts down after a goal (ball stays in the net)
let userP = null, HOLDER = null, SET = null, restart = 0, lastTouch = 'home', matchMs = 0, half = 1, breakFr = 0, over = false, lastT = performance.now();
const SIM_HZ = 40;            // game logic always runs 40 steps a second, so it is the same speed on 60Hz and 120Hz screens
const HALF_MS = 75000;   // each half is 75 seconds
let goalSide = 0;                // which goal the ball went into (+1 or -1)
const joy = { x: 0, z: 0 };      // touch stick position, -1 to 1
const scoreEl = document.getElementById('score');
const infoEl = document.getElementById('info');
const INFO_PLAYING = 'Left stick / WASD move • Pass (X): pass, or switch player when you do not have the ball • Shoot (Space) • Hold Sprint (Shift)';
let touchSprint = false;

// Starting spots. Blue = home (you + 2 teammates), attacks the right goal.
// Red = away (computer), attacks the left goal.
// Your squad: Wisdom (striker, you), K Rejoice (right wing), K Mapalo (central midfield)
const HOME_SPOTS = [[-3, 0], [-7, 7], [-8, -2], [-15, 3], [-22.6, 0]];
const AWAY_SPOTS = [[4, 1], [8, -6], [9, 3], [15, -3], [22.6, 0]];
const HOME_INFO = [
  { name: 'Wisdom', role: 'ST' }, { name: 'K Rejoice', role: 'RW' }, { name: 'K Mapalo', role: 'CM' },
  { name: 'Chike', role: 'DEF' }, { name: 'Kato', role: 'GK' }
];
const AWAY_NAMES = ['Kelechi', 'Tayo', 'Nkosana', 'Mandla', 'Mwelwa'];
const AWAY_ROLES = ['ST', 'RW', 'CM', 'DEF', 'GK'];
// Real-person player sprites (assets/foot/<slug>/<pose>.webp); sizes are [width, height, anchorX] in source pixels
const FOOT = {"wisdom":{"idle":[91,300,48],"walk_a":[146,293,88],"walk_b":[177,287,99],"run":[199,286,108],"kick":[226,289,114]},"k_rejoice":{"idle":[99,300,51],"walk_a":[155,292,85],"walk_b":[174,286,89],"run":[213,252,111],"kick":[224,294,113]},"k_mapalo":{"idle":[93,300,50],"walk_a":[163,293,90],"walk_b":[179,286,90],"run":[218,277,110],"kick":[224,284,113]},"kelechi":{"idle":[89,300,48],"walk_a":[163,290,91],"walk_b":[177,283,93],"run":[196,255,106],"kick":[227,294,114]},"tayo":{"idle":[104,300,57],"walk_a":[159,292,94],"walk_b":[179,285,95],"run":[220,248,112],"kick":[226,282,113]},"nkosana":{"idle":[106,300,57],"walk_a":[185,298,102],"walk_b":[201,294,101],"run":[210,270,111],"kick":[227,286,114]}};
const SLUGS = { 'Wisdom': 'wisdom', 'K Rejoice': 'k_rejoice', 'K Mapalo': 'k_mapalo', 'Kelechi': 'kelechi', 'Tayo': 'tayo', 'Nkosana': 'nkosana', 'Chike': 'chike', 'Kato': 'kato', 'Mandla': 'mandla', 'Kundwe': 'kundwe', 'Mwelwa': 'mwelwa' };
const SPR_H = 2.5, SPR_REF = 300;
const texLoader = new THREE.TextureLoader();
const texCache = {};
function spriteTex(slug, pose) {
  const k = slug + '/' + pose;
  return texCache[k] || (texCache[k] = texLoader.load('assets/foot/' + k + '.webp'));
}

class Player {
  constructor(color, x, z, isUser = false, team = 'home', label = '', role = '') {
    this.isUser = isUser;
    this.team = team;
    this.dir = team === 'home' ? 1 : -1;       // direction this team attacks along x
    this.role = role;
    this.gk = role === 'GK'; this.tackleCd = 0;
    this.speed = label.startsWith('Wisdom') ? 0.17 : this.gk ? 0.1 : role === 'RW' ? 0.14 : team === 'away' ? 0.115 : 0.12;  // Wisdom is quickest, Rejoice is the fastest teammate
    this.kickCooldown = 0;
    this.stamina = 100;                        // Sprint: hold to run faster, it drains stamina
    this.burstTimer = 0;
    this.burstCooldown = 0;
    this.home = new THREE.Vector2(x, z);       // formation spot
    this.mesh = this.createMesh(color, label);
    this.mesh.position.set(x, 0, z);
    if (label) this.mesh.add(makeLabel(label, isUser));
    scene.add(this.mesh);
  }

  createMesh(color, label) {
    const g = new THREE.Group();
    const nm = (label || 'Player').replace(/ (ST|RW|CMD|CM|DEF|GK)$/, '');
    this.slug = SLUGS[nm] || nm.toLowerCase();
    this.flip = 1; this.lx = 0; this.lz = 0; this.kickT = 0; this.pk = 0; this.tick = 0;

    // soft shadow and a team ring under the feet (pink = home, blue = away)
    const sh = new THREE.Mesh(new THREE.CircleGeometry(0.75, 24), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35 }));
    sh.rotation.x = -Math.PI / 2; sh.position.y = 0.02; g.add(sh);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.78, 0.92, 32), new THREE.MeshBasicMaterial({ color: this.team === 'away' ? 0x4aa8ff : 0xff2e63, transparent: true, opacity: 0.9 }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.03; g.add(ring); this.ring = ring;

    // the player: a 3D body with kit, socks, boots, head, hair and face
    const SK = { wisdom: 0x6b4226, krejoice: 0x5a3820, kmapalo: 0x7a4e2d };
    const skinC = SK[this.slug] || [0x8d5a36, 0x6b4226, 0xc68a5c, 0x4e3220, 0xa86f45][(nm.length + nm.charCodeAt(0)) % 5];
    const hairC = 0x14110f;
    const gk = this.role === 'GK';
    const kit = gk ? 0x2fbf71 : color, shortsC = gk ? 0x15613a : (this.team === 'away' ? 0x7a1f18 : 0x1a1a22);
    const M = c => new THREE.MeshLambertMaterial({ color: c });
    const skin = M(skinC), kitM = M(kit), shM = M(shortsC), sockM = M(this.team === 'away' ? 0xe74c3c : 0xff2e63), boot = M(0x0b0b0d);
    const add = (parent, geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; parent.add(m); return m; };
    const fig = new THREE.Group(); g.add(fig); this.fig = fig;
    add(fig, new THREE.BoxGeometry(0.66, 0.78, 0.36), kitM, 0, 1.38, 0);            // shirt
    add(fig, new THREE.BoxGeometry(0.64, 0.34, 0.38), shM, 0, 0.9, 0);               // shorts
    add(fig, new THREE.CylinderGeometry(0.08, 0.1, 0.16, 10), skin, 0, 1.84, 0);     // neck
    const head = add(fig, new THREE.SphereGeometry(0.21, 20, 16), skin, 0, 2.02, 0); head.scale.set(0.92, 1.08, 1);
    const hair = add(fig, new THREE.SphereGeometry(0.225, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.52), M(hairC), 0, 2.05, -0.015); hair.scale.set(0.95, 1.05, 1.02);
    const eyeW = M(0xffffff), eyeB = M(0x0b0b0d);
    for (const sx of [-1, 1]) {
      add(fig, new THREE.SphereGeometry(0.035, 8, 8), eyeW, sx * 0.075, 2.05, 0.185);
      add(fig, new THREE.SphereGeometry(0.018, 8, 8), eyeB, sx * 0.075, 2.05, 0.215);
      add(fig, new THREE.BoxGeometry(0.07, 0.015, 0.02), M(hairC), sx * 0.075, 2.11, 0.19);   // brows
    }
    add(fig, new THREE.BoxGeometry(0.09, 0.02, 0.02), M(0x3a1d14), 0, 1.93, 0.2);            // mouth
    add(fig, new THREE.SphereGeometry(0.035, 8, 8), skin, 0, 1.99, 0.215);                  // nose
    const limb = (x, y, upperM, lowerM, len, r, boots) => {   // pivot at the hip / shoulder
      const pv = new THREE.Group(); pv.position.set(x, y, 0); fig.add(pv);
      add(pv, new THREE.CylinderGeometry(r, r * 0.9, len * 0.5, 10), upperM, 0, -len * 0.25, 0);
      add(pv, new THREE.CylinderGeometry(r * 0.9, r * 0.8, len * 0.5, 10), lowerM, 0, -len * 0.75, 0);
      if (boots) add(pv, new THREE.BoxGeometry(0.17, 0.1, 0.32), boot, 0, -len - 0.02, 0.07);
      return pv;
    };
    this.legL = limb(-0.16, 0.74, skin, sockM, 0.74, 0.1, true);
    this.legR = limb(0.16, 0.74, skin, sockM, 0.74, 0.1, true);
    this.armL = limb(-0.43, 1.7, kitM, skin, 0.7, 0.085, false);
    this.armR = limb(0.43, 1.7, kitM, skin, 0.7, 0.085, false);
    this.phase = 0;
    return g;
  }

  setPose() {}   // old flat-picture poses are gone: players are 3D models now

  animSprite() {
    const p = this.mesh.position;
    const sp = Math.hypot(p.x - this.lx, p.z - this.lz);
    this.lx = p.x; this.lz = p.z;
    if (this.kickCooldown > this.pk) this.kickT = 14;
    this.pk = this.kickCooldown;
    if (this.kickT > 0) this.kickT--;
    this.tick++;
    const run = Math.min(1, sp / 0.1);
    this.phase += Math.min(sp, 0.3) * 4.6;
    const sw = Math.sin(this.phase) * 0.95 * run;
    this.legL.rotation.x = sw; this.legR.rotation.x = -sw;
    this.armL.rotation.x = -sw * 0.8; this.armR.rotation.x = sw * 0.8;
    if (this.kickT > 0) { const k = this.kickT / 14; this.legR.rotation.x = -1.35 * Math.sin(k * Math.PI); this.armL.rotation.x = 0.7 * Math.sin(k * Math.PI); }
    this.fig.position.y = Math.abs(Math.sin(this.phase)) * 0.07 * run;
    this.fig.rotation.x = run * 0.14;   // lean into the run
  }

  reset() {
    this.mesh.position.set(this.home.x, 0, this.home.y);
    this.kickCooldown = 0;
  }

  moveToward(tx, tz, stopDist, mult = 1) {
    const p = this.mesh.position;
    const dx = tx - p.x, dz = tz - p.z;
    const d = Math.hypot(dx, dz);
    if (d > stopDist) {
      p.x += (dx / d) * this.speed * mult;
      p.z += (dz / d) * this.speed * mult;
      this.mesh.rotation.y = Math.atan2(dx, dz);
    }
  }

  update() {
    if (!gameStarted || goalTimer > 0 || breakFr > 0) return;
    if (this.tackleCd > 0) this.tackleCd--;
    if (this.kickCooldown > 0) this.kickCooldown--;
    if (this.burstTimer > 0) this.burstTimer--;
    if (this.burstCooldown > 0) this.burstCooldown--;

    if (this.isUser) this.updateUser();
    else this.updateAI();

    // Stay on pitch
    const p = this.mesh.position;
    p.x = THREE.MathUtils.clamp(p.x, -22, 22);
    p.z = THREE.MathUtils.clamp(p.z, -13.5, 13.5);
  }

  updateUser() {
    let dx = 0, dz = 0;
    if (keys['ArrowUp'] || keys['w'] || keys['W']) dz -= 1;
    if (keys['ArrowDown'] || keys['s'] || keys['S']) dz += 1;
    if (keys['ArrowLeft'] || keys['a'] || keys['A']) dx -= 1;
    if (keys['ArrowRight'] || keys['d'] || keys['D']) dx += 1;

    let amount = 1;
    if (dx || dz) {
      const len = Math.hypot(dx, dz);
      dx /= len; dz /= len;
    } else {
      // touch stick (move slower or faster depending on how far you push)
      dx = joy.x; dz = joy.z;
      amount = Math.min(1, Math.hypot(dx, dz));
    }

    const sprinting = (keys['Shift'] || touchSprint) && this.stamina > 0 && (dx || dz);
    if (sprinting) this.stamina = Math.max(0, this.stamina - 1.1); else this.stamina = Math.min(100, this.stamina + (this.stamina < 15 ? 0.25 : 0.5));
    const sp = this.speed * (sprinting ? 1.45 : 1);
    if (dx || dz) {
      const len = Math.hypot(dx, dz);
      this.mesh.position.x += (dx / len) * sp * amount;
      this.mesh.position.z += (dz / len) * sp * amount;
      this.mesh.rotation.y = Math.atan2(dx, dz);
    }

    // Close control: the ball stays at Wisdom's feet while he runs with it
    const bd = ball.userData;
    if (bd.noDribble > 0) {
      bd.noDribble--;
    } else if (HOLDER === this && !(dx || dz)) {
      bd.vel.multiplyScalar(0.85);   // stand still and the ball is trapped
    } else if ((dx || dz) && ball.position.y < 0.7 && (!HOLDER || HOLDER === this)) {
      touched(this);
      const p = this.mesh.position;
      if (p.distanceTo(ball.position) < 1.5) {
        const len2 = Math.hypot(dx, dz);
        const nx = dx / len2, nz = dz / len2;
        ball.position.x += ((p.x + nx * 0.95) - ball.position.x) * 0.5;
        ball.position.z += ((p.z + nz * 0.95) - ball.position.z) * 0.5;
        bd.vel.set(nx * sp * amount, 0, nz * sp * amount);
      }
    }
  }

  keep() {
    const p = this.mesh.position, bp = ball.position, v = ball.userData.vel;
    const gx = goalOf(this.team), sg = Math.sign(gx);
    let tz = THREE.MathUtils.clamp(bp.z * 0.35, -2.6, 2.6);
    if (v.x * sg > 0.05 && Math.abs(bp.x - gx) < 14) tz = THREE.MathUtils.clamp(bp.z + v.z * ((gx - bp.x) / v.x), -3, 3);
    const dx = gx - sg * 1.6 - p.x, dz = tz - p.z, d = Math.hypot(dx, dz);
    if (d > 0.1) { const st = Math.min(this.speed * 1.5, d); p.x += dx / d * st; p.z += dz / d * st; }
    this.mesh.rotation.y = -sg * Math.PI / 2;
    if (p.distanceTo(bp) < 1.9 && bp.y < 2.7 && this.kickCooldown === 0) {
      if (Math.hypot(v.x, v.z) > 0.25 && Math.random() < 0.4) {   // parried
        v.x *= -0.5; v.z += (Math.random() - 0.5) * 0.3; v.y = 0.08; this.kickCooldown = 30; touched(this);
      } else {                                                      // caught: roll it to a teammate
        const m = bestMate(this);
        if (m) passTo(this, m.mesh.position.x, m.mesh.position.z); else passTo(this, p.x - sg * 12, 0);
      }
    }
  }

  carry() {
    const p = this.mesh.position, gx = goalOf(this.team), sg = Math.sign(gx);
    let near = Infinity, nf = null;
    for (const f of players) {
      if (f.team === this.team || f.gk) continue;
      const d = f.mesh.position.distanceTo(p); if (d < near) { near = d; nf = f; }
    }
    const gk = players.find(o => o.team !== this.team && o.gk);
    const dg = Math.hypot(gx - p.x, p.z);
    if ((this.think = (this.think || 0) - 1) <= 0) {
      this.think = 18;
      if (dg < 13 && Math.random() < 0.85) {   // shoot at the corner away from the keeper
        const tz = (gk && gk.mesh.position.z > 0 ? -1 : 1) * (1.6 + Math.random());
        const dx = gx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz);
        ball.userData.vel.set(dx / d * 0.5, 0.05 + Math.random() * 0.06, dz / d * 0.5);
        ball.userData.noDribble = 14; this.kickCooldown = 45; this.kickT = 14; touched(this); return;
      }
      if (near < 2.6 || (dg > 20 && Math.random() < 0.3)) {
        const m = bestMate(this);
        if (m) { passTo(this, m.mesh.position.x + sg * 2, m.mesh.position.z); return; }
      }
    }
    let tz = p.z * 0.6;
    if (nf && near < 3.5) tz += (p.z - nf.mesh.position.z >= 0 ? 1 : -1) * 3;   // swerve round the defender
    this.moveToward(gx - sg * 3, THREE.MathUtils.clamp(tz, -11, 11), 0.2, 0.9);
    const nx = Math.sin(this.mesh.rotation.y), nz = Math.cos(this.mesh.rotation.y);
    ball.position.x += ((p.x + nx * 0.95) - ball.position.x) * 0.5;
    ball.position.z += ((p.z + nz * 0.95) - ball.position.z) * 0.5;
    ball.userData.vel.set(nx * this.speed * 0.9, 0, nz * this.speed * 0.9);
    touched(this);
  }

  updateAI() {
    const p = this.mesh.position, bp = ball.position, v = ball.userData.vel;
    if (SET && SET.taker === this) {   // taking a throw-in, corner or goal kick
      if (restart < 25) {
        const m = bestMate(this);
        if (m) passTo(this, m.mesh.position.x, m.mesh.position.z); else passTo(this, 0, 0);
        restart = 0; SET = null; infoEl.textContent = INFO_PLAYING;
      }
      return;
    }
    if (this.gk) return this.keep();
    const gx = goalOf(this.team), sg = Math.sign(gx);
    if (HOLDER === this) return this.carry();
    const weHave = HOLDER && HOLDER.team === this.team;
    let ch = null, b = Infinity;
    for (const m of players) {
      if (m.team !== this.team || m.gk || m.isUser) continue;
      const d = m.mesh.position.distanceTo(bp); if (d < b) { b = d; ch = m; }
    }
    const userClose = players.some(o => o.team === this.team && o.isUser && o.mesh.position.distanceTo(bp) < 3);
    if (ch === this && !weHave && !(userClose && !HOLDER)) {   // go for the ball, or press the man with it
      this.moveToward(bp.x + v.x * 5, bp.z + v.z * 5, 0.2, 1);
      if (HOLDER && p.distanceTo(HOLDER.mesh.position) < 1.3 && this.tackleCd === 0) {
        this.tackleCd = 50;
        if (Math.random() < (HOLDER.isUser ? 0.35 : 0.5)) {   // tackle won
          v.set(sg * 0.12, 0, (Math.random() - 0.5) * 0.1);
          HOLDER.kickCooldown = 40; ball.userData.noDribble = 20; touched(this);
        }
      }
    } else if (weHave) {   // support run: strikers push up, the winger stays wide, the defender drops
      const fx = THREE.MathUtils.clamp(bp.x + sg * (this.role === 'ST' ? 9 : this.role === 'RW' ? 6 : this.role === 'DEF' ? -3 : 2), -21, 21);
      const fz = this.role === 'RW' ? 9 * Math.sign(this.home.y || 1) : this.role === 'ST' ? bp.z * -0.4 : this.home.y * 0.8;
      this.moveToward(fx, fz, 0.6, 0.85);
    } else {   // defend: mark the nearest attacker, stay goal-side
      let t = null, bd = 1e9;
      for (const f of players) {
        if (f.team === this.team || f.gk || f === HOLDER) continue;
        const d = f.mesh.position.distanceTo(p); if (d < bd) { bd = d; t = f; }
      }
      const k = this.role === 'DEF' ? 0.45 : 0.2;
      if (t) this.moveToward(t.mesh.position.x + (-gx - t.mesh.position.x) * k, t.mesh.position.z * 0.9, 0.6, 0.9);
      else this.moveToward(this.home.x, this.home.y, 0.5, 0.8);
    }
  }
}

function goalOf(t) { return t === 'home' ? 24.2 : -24.2; }
function touched(p) { lastTouch = p.team; }
function passTo(p, tx, tz) {
  const bp = ball.position, dx = tx - bp.x, dz = tz - bp.z, d = Math.hypot(dx, dz) || 1;
  const pw = Math.min(0.62, 0.17 + d * 0.021);
  ball.userData.vel.set(dx / d * pw, 0.03 + d * 0.0015, dz / d * pw);
  ball.userData.noDribble = 14; p.kickCooldown = 40; p.kickT = 14; touched(p);
}
// Best teammate to pass to: ahead of you (or in the direction given), close enough, nobody standing in the way
function bestMate(p, dirx, dirz) {
  let best = null, bs = -1e9; const sg = Math.sign(goalOf(p.team)), a = p.mesh.position;
  for (const m of players) {
    if (m === p || m.team !== p.team || m.gk) continue;
    const dx = m.mesh.position.x - a.x, dz = m.mesh.position.z - a.z, d = Math.hypot(dx, dz);
    if (d < 3 || d > 26) continue;
    let sc = (dirx !== undefined ? (dx * dirx + dz * dirz) / d * 10 : sg * dx * 0.5) - d * 0.15;
    for (const f of players) {
      if (f.team === p.team) continue;
      const fx = f.mesh.position.x - a.x, fz = f.mesh.position.z - a.z;
      const t = Math.max(0, Math.min(1, (fx * dx + fz * dz) / (d * d)));
      if (Math.hypot(fx - dx * t, fz - dz * t) < 1.5) sc -= 8;
    }
    if (sc > bs) { bs = sc; best = m; }
  }
  return best;
}
// Throw-in, corner or goal kick: ball is placed, the taker walks to it and the game waits
function setPiece(team, x, z, label, gkTaker) {
  ball.position.set(x, 0.3, z); ball.userData.vel.set(0, 0, 0);
  const pool = players.filter(o => o.team === team && (gkTaker ? o.gk : !o.gk));
  let t = pool[0], bd = 1e9;
  for (const o of pool) { const d = o.mesh.position.distanceTo(ball.position); if (d < bd) { bd = d; t = o; } }
  if (label === 'Throw-in') t.mesh.position.set(x, 0, z + (z > 0 ? -0.9 : 0.9));
  else t.mesh.position.set(x + (x > 0 ? -0.9 : 0.9), 0, z);
  if (team === 'home' && !t.gk) setControl(t);
  SET = { taker: t }; restart = t === userP ? 150 : 70; lastTouch = team;
  infoEl.textContent = label + (t === userP ? ' - you take it (Kick or Pass)' : '');
}
function setControl(p) {
  if (userP === p) return;
  players.forEach(o => { if (o.team === 'home') { o.isUser = o === p; o.ring.scale.setScalar(o === p ? 1.4 : 1); o.ring.material.opacity = o === p ? 1 : 0.4; } });
  userP = p;
}
function updateScoreText() {
  const mins = Math.min(90, Math.floor((half - 1) * 45 + matchMs / HALF_MS * 45));
  scoreEl.textContent = `Home ${score.home} - ${score.away} Away  \u00b7  ${mins}'`;
}
// Runs once per frame before the players move: who has the ball, who you control, the match clock
function frameLogic() {
  const dt = 1000 / SIM_HZ;
  HOLDER = null;
  if (ball.position.y < 1) {
    let bd = 1.45;
    for (const q of players) {
      if (q.kickCooldown > 0 || q.gk) continue;
      const d = q.mesh.position.distanceTo(ball.position); if (d < bd) { bd = d; HOLDER = q; }
    }
  }
  if (!gameStarted || goalTimer > 0 || breakFr > 0) return;
  if (HOLDER !== userP && !(SET && SET.taker === userP)) {   // switch to the teammate nearest the ball
    let bn = null, bd = 1e9;
    for (const o of players) {
      if (o.team !== 'home' || o.gk) continue;
      const d = o.mesh.position.distanceTo(ball.position); if (d < bd) { bd = d; bn = o; }
    }
    if (bn && bn !== userP && bd < userP.mesh.position.distanceTo(ball.position) - 2.5) setControl(bn);
  }
  matchMs += dt;
  if (matchMs >= HALF_MS) {
    if (half === 1) {
      half = 2; matchMs = 0; breakFr = 200; SET = null; restart = 0; infoEl.textContent = 'Half time';
      resetBall(); players.forEach(p => p.reset());
    } else {
      over = true; gameStarted = false;
      infoEl.textContent = `Full time: Home ${score.home} - ${score.away} Away`;
      const sb = document.getElementById('startBtn'); sb.textContent = 'Play again'; sb.style.display = ''; sb.onclick = () => location.reload();
    }
  }
  updateScoreText();
}

function pass() {
  if (!gameStarted || goalTimer > 0) return;
  const u = userP;
  if (u.mesh.position.distanceTo(ball.position) > 2.1) {   // no ball: the Pass button switches to the closest teammate
    let bn = null, bd = 1e9;
    for (const o of players) {
      if (o.team !== 'home' || o.gk || o === u) continue;
      const d = o.mesh.position.distanceTo(ball.position); if (d < bd) { bd = d; bn = o; }
    }
    if (bn) setControl(bn);
    return;
  }
  let dx = 0, dz = 0;
  if (keys['ArrowUp'] || keys['w'] || keys['W']) dz -= 1;
  if (keys['ArrowDown'] || keys['s'] || keys['S']) dz += 1;
  if (keys['ArrowLeft'] || keys['a'] || keys['A']) dx -= 1;
  if (keys['ArrowRight'] || keys['d'] || keys['D']) dx += 1;
  if (!dx && !dz) { dx = joy.x; dz = joy.z; }
  if (!dx && !dz) { dx = Math.sin(u.mesh.rotation.y); dz = Math.cos(u.mesh.rotation.y); }
  const l = Math.hypot(dx, dz) || 1;
  const m = bestMate(u, dx / l, dz / l);
  if (m) { passTo(u, m.mesh.position.x + 1.5, m.mesh.position.z); restart = 0; SET = null; infoEl.textContent = INFO_PLAYING; }
}

function init() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b0c10);
  scene.fog = new THREE.Fog(0x0b0c10, 45, 95);

  camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 200);
  camera.position.set(0, 16, 26);

  const canvas = document.getElementById('game');
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  // Lights
  scene.add(new THREE.AmbientLight(0xffffff, 0.5));
  const sun = new THREE.DirectionalLight(0xffffff, 1.15);
  sun.position.set(12, 28, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 4;
  sun.shadow.camera.far = 70;
  sun.shadow.camera.left = -28;
  sun.shadow.camera.right = 28;
  sun.shadow.camera.top = 28;
  sun.shadow.camera.bottom = -28;
  scene.add(sun);

  createPitch();
  createBall();
  createGoal(-24.2);
  createGoal(24.2);

  // Players: index 0 is you (Wisdom, blue)
  HOME_INFO.forEach((info, i) => {
    players.push(new Player(0xf0f0f2, HOME_SPOTS[i][0], HOME_SPOTS[i][1], i === 0, 'home', info.name + ' ' + info.role, info.role));
  });
  AWAY_NAMES.forEach((name, i) => {
    players.push(new Player(0xe74c3c, AWAY_SPOTS[i][0], AWAY_SPOTS[i][1], false, 'away', name + ' ' + AWAY_ROLES[i], AWAY_ROLES[i]));
  });

  setControl(players[0]);

  // Events
  addEventListener('resize', onResize);
  addEventListener('keydown', e => { keys[e.key] = true; if (e.code === 'Space') kick(); if (e.key === 'x' || e.key === 'X') pass(); });
  addEventListener('keyup', e => keys[e.key] = false);

  document.getElementById('startBtn').onclick = () => {
    gameStarted = true;
    document.getElementById('startBtn').style.display = 'none';
    infoEl.textContent = INFO_PLAYING;
  };

  // Kick button (pointerdown so it reacts instantly on phones, even while holding the stick)
  const kickBtn = document.getElementById('btnKick');
  kickBtn.addEventListener('pointerdown', e => { e.preventDefault(); kick(); });
  const burstBtn = document.getElementById('btnBurst');
  if (burstBtn) {
    burstBtn.addEventListener('pointerdown', e => { e.preventDefault(); touchSprint = true; });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => burstBtn.addEventListener(t, () => { touchSprint = false; }));
  }

  const passBtn = document.getElementById('btnPass');
  if (passBtn) passBtn.addEventListener('pointerdown', e => { e.preventDefault(); pass(); });

  setupStick();
  animate();
}

// Touch stick on the left side of the screen
function setupStick() {
  const stick = document.getElementById('stick');
  const knob = document.getElementById('stickKnob');
  if (!stick || !knob) return;
  let activeId = null;
  const MAX = 46; // how far the knob can travel in pixels

  const move = e => {
    const r = stick.getBoundingClientRect();
    let dx = e.clientX - (r.left + r.width / 2);
    let dy = e.clientY - (r.top + r.height / 2);
    const d = Math.hypot(dx, dy);
    if (d > MAX) { dx = dx / d * MAX; dy = dy / d * MAX; }
    knob.style.transform = `translate(${dx}px, ${dy}px)`;
    const nx = dx / MAX, ny = dy / MAX;
    // small dead zone so the player does not drift
    if (Math.hypot(nx, ny) < 0.15) { joy.x = 0; joy.z = 0; }
    else { joy.x = nx; joy.z = ny; }
  };
  const end = e => {
    if (e.pointerId !== activeId) return;
    activeId = null;
    joy.x = 0; joy.z = 0;
    knob.style.transform = 'translate(0px, 0px)';
  };

  stick.addEventListener('pointerdown', e => {
    e.preventDefault();
    activeId = e.pointerId;
    stick.setPointerCapture(e.pointerId);
    move(e);
  });
  stick.addEventListener('pointermove', e => { if (e.pointerId === activeId) move(e); });
  stick.addEventListener('pointerup', end);
  stick.addEventListener('pointercancel', end);
}

// Name tag that floats above a player
function makeLabel(text, isUser) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 64;
  const g2 = c.getContext('2d');
  g2.font = '700 30px system-ui, sans-serif';
  g2.textAlign = 'center';
  g2.textBaseline = 'middle';
  g2.lineWidth = 6;
  g2.strokeStyle = 'rgba(5,7,13,0.85)';
  g2.strokeText(text, 128, 32);
  g2.fillStyle = isUser ? '#ff2e63' : '#ffffff';
  g2.fillText(text, 128, 32);
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthTest: false }));
  sprite.scale.set(3.4, 0.85, 1);
  sprite.position.y = 2.7;
  return sprite;
}

function createPitch() {
  const grass = new THREE.Mesh(
    new THREE.PlaneGeometry(50, 30),
    new THREE.MeshStandardMaterial({ color: 0x2d8a4e, roughness: 0.92 })
  );
  grass.rotation.x = -Math.PI / 2;
  grass.receiveShadow = true;
  scene.add(grass);

  // White lines
  const lineMat = new THREE.LineBasicMaterial({ color: 0xffffff });
  const addLine = (pts) => {
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    scene.add(new THREE.Line(geo, lineMat));
  };

  // Boundary
  addLine([
    new THREE.Vector3(-24, 0.03, -14),
    new THREE.Vector3(24, 0.03, -14),
    new THREE.Vector3(24, 0.03, 14),
    new THREE.Vector3(-24, 0.03, 14),
    new THREE.Vector3(-24, 0.03, -14)
  ]);

  // Center line
  addLine([new THREE.Vector3(0, 0.03, -14), new THREE.Vector3(0, 0.03, 14)]);

  // Center circle
  const circle = [];
  for (let i = 0; i <= 64; i++) {
    const a = (i / 64) * Math.PI * 2;
    circle.push(new THREE.Vector3(Math.cos(a) * 5.5, 0.03, Math.sin(a) * 5.5));
  }
  addLine(circle);
}

function createBall() {
  ball = new THREE.Mesh(
    new THREE.SphereGeometry(0.3, 32, 32),
    new THREE.MeshStandardMaterial({ color: 0xf5f5f5, roughness: 0.35 })
  );
  ball.position.set(0, 0.3, 0);
  ball.castShadow = true;
  ball.userData.vel = new THREE.Vector3();
  ball.userData.noDribble = 0;
  scene.add(ball);
}

// A flat grid of thin lines, w wide and h high, in the local x/y plane
function netGrid(w, h, nx, ny) {
  const pts = [];
  for (let i = 0; i <= nx; i++) {
    const x = -w / 2 + (w * i) / nx;
    pts.push(new THREE.Vector3(x, -h / 2, 0), new THREE.Vector3(x, h / 2, 0));
  }
  for (let j = 0; j <= ny; j++) {
    const y = -h / 2 + (h * j) / ny;
    pts.push(new THREE.Vector3(-w / 2, y, 0), new THREE.Vector3(w / 2, y, 0));
  }
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const mat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 });
  return new THREE.LineSegments(geo, mat);
}

function createGoal(x) {
  const s = Math.sign(x);          // +1 right goal, -1 left goal
  const depth = 2.2;               // how far the net goes behind the line
  const mat = new THREE.MeshStandardMaterial({ color: 0xf0f0f0 });
  const postGeo = new THREE.CylinderGeometry(0.11, 0.11, 3.1, 8);

  const left = new THREE.Mesh(postGeo, mat);
  left.position.set(x, 1.55, -3.4);
  scene.add(left);

  const right = new THREE.Mesh(postGeo, mat);
  right.position.set(x, 1.55, 3.4);
  scene.add(right);

  const bar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 7, 8),
    mat
  );
  bar.rotation.z = Math.PI / 2;
  bar.position.set(x, 3.1, 0);
  scene.add(bar);

  // Net: back, two sides and the roof
  const back = netGrid(6.8, 3.1, 17, 8);
  back.rotation.y = Math.PI / 2;
  back.position.set(x + s * depth, 1.55, 0);
  scene.add(back);

  [-3.4, 3.4].forEach(z => {
    const side = netGrid(depth, 3.1, 6, 8);
    side.position.set(x + s * depth / 2, 1.55, z);
    scene.add(side);
  });

  const roof = netGrid(depth, 6.8, 6, 17);
  roof.rotation.x = -Math.PI / 2;
  roof.position.set(x + s * depth / 2, 3.1, 0);
  scene.add(roof);
}

function kick() {
  if (!gameStarted || goalTimer > 0) return;
  const user = userP;
  user.kickT = 14;
  const dist = user.mesh.position.distanceTo(ball.position);
  if (dist < 2.1) {
    const dir = new THREE.Vector3().subVectors(ball.position, user.mesh.position);
    dir.y = 0;
    dir.normalize();
    let power = 0.54, lift = 0.16;
    // Finesse shot: near the other goal, Wisdom places it toward the far post
    if (user.mesh.position.x > 10) {
      const aim = new THREE.Vector3(24.2 - ball.position.x, 0, (user.mesh.position.z > 0 ? -2.3 : 2.3) - ball.position.z).normalize();
      dir.multiplyScalar(0.3).add(aim.multiplyScalar(0.7)).normalize();
      power = 0.58;
      lift = 0.12;
    }
    ball.userData.vel.copy(dir.multiplyScalar(power));
    ball.userData.vel.y = lift;
    ball.userData.noDribble = 14;
    touched(user); user.kickCooldown = 20; restart = 0; SET = null;
  }
}

// Burst: a short sprint, then a pause before you can use it again
function burst() {
  if (!gameStarted || goalTimer > 0) return;
  const user = userP;
  if (user.burstCooldown === 0) {
    user.burstTimer = 40;
    user.burstCooldown = 150;
  }
}

function updateBall() {
  const v = ball.userData.vel;
  if (breakFr > 0) { breakFr--; v.set(0, 0, 0); if (breakFr === 0) infoEl.textContent = INFO_PLAYING; return; }
  if (restart > 0 && SET) {   // set piece: ball waits for the taker
    restart--; v.set(0, 0, 0);
    if (restart === 0) { SET = null; infoEl.textContent = INFO_PLAYING; }
    return;
  }
  v.y -= 0.011;
  ball.position.add(v);

  if (ball.position.y < 0.3) {
    ball.position.y = 0.3;
    v.y *= -0.52;
    v.x *= 0.91;
    v.z *= 0.91;
  }

  v.x *= 0.984;
  v.z *= 0.984;

  // Goal just scored: the ball rolls into the net and stops there
  if (goalTimer > 0) {
    const backX = 24.2 + 2.2 - 0.3;
    if (Math.abs(ball.position.x) > backX) {
      ball.position.x = goalSide * backX;
      v.x *= -0.2;
    }
    if (Math.abs(ball.position.z) > 3.1) {
      ball.position.z = Math.sign(ball.position.z) * 3.1;
      v.z *= -0.2;
    }
    if (ball.position.y > 2.8) {
      ball.position.y = 2.8;
      v.y = -Math.abs(v.y) * 0.2;
    }
    goalTimer--;
    if (goalTimer === 0) {
      resetBall();
      players.forEach(p => p.reset());
      infoEl.textContent = INFO_PLAYING;
    }
    return;
  }

  // Simple goal detection
  if (Math.abs(ball.position.x) > 24.5 && Math.abs(ball.position.z) < 3.5 && ball.position.y < 3.2) {
    if (ball.position.x > 0) score.home++;
    else score.away++;
    updateScoreText();
    goalSide = ball.position.x > 0 ? 1 : -1; SET = null; restart = 0;
    goalTimer = 110;
    infoEl.textContent = goalSide > 0 ? 'GOAL! Home scores' : 'GOAL! Away scores';
    return;
  }

  // Out of play: throw-in, corner or goal kick
  const bp = ball.position;
  if (Math.abs(bp.z) > 14.2 && Math.abs(bp.x) < 24.5) {
    setPiece(lastTouch === 'home' ? 'away' : 'home', THREE.MathUtils.clamp(bp.x, -22, 22), Math.sign(bp.z) * 13.8, 'Throw-in');
  } else if (Math.abs(bp.x) > 24.5) {
    const side = Math.sign(bp.x), def = side > 0 ? 'away' : 'home';
    if (lastTouch === def) setPiece(def === 'home' ? 'away' : 'home', side * 23.6, (bp.z >= 0 ? 1 : -1) * 13.6, 'Corner');
    else setPiece(def, side * 21, 0, 'Goal kick', true);
  }
}

function resetBall() {
  ball.position.set(0, 0.3, 0);
  ball.userData.vel.set(0, 0, 0);
}

// Stop players standing on top of each other
function separatePlayers() {
  for (let i = 0; i < players.length; i++) {
    for (let j = i + 1; j < players.length; j++) {
      const a = players[i].mesh.position, b = players[j].mesh.position;
      const dx = b.x - a.x, dz = b.z - a.z;
      const d = Math.hypot(dx, dz);
      if (d > 0 && d < 1) {
        const push = (1 - d) / 2;
        a.x -= (dx / d) * push; a.z -= (dz / d) * push;
        b.x += (dx / d) * push; b.z += (dz / d) * push;
      }
    }
  }
}

function onResize() {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
}

const VIEWS = [
  { n: 'Broadcast', o: [0, 16, 18], l: [0, 0, 0], k: 0.045, fov: 55 },
  { n: 'Tactical', o: [0, 28, 9], l: [0, 0, 0], k: 0.05, fov: 55 },
  { n: 'Dream League (top)', o: [0, 36, 0.1], l: [0, 0, 0], k: 0.06, fov: 50 },
  { n: 'Behind player', o: [-11, 6, 0], l: [9, 0, 0], k: 0.08, fov: 65 },
  { n: 'Low cinematic', o: [0, 4.5, 11], l: [0, 0, 0], k: 0.06, fov: 60 }
];
let viewIdx = 0;
function nextView() {
  viewIdx = (viewIdx + 1) % VIEWS.length;
  const b = document.getElementById('camBtn'); if (b) b.textContent = 'Camera: ' + VIEWS[viewIdx].n;
}
document.getElementById('camBtn').addEventListener('click', nextView);
addEventListener('keydown', e => { if (e.key === 'v' || e.key === 'V') nextView(); });
if (window.titleCard) titleCard('soccer3d');

let acc = 0;
function animate() {
  requestAnimationFrame(animate);

  const now = performance.now();
  acc = Math.min(acc + (now - lastT), 250); lastT = now;
  const STEP = 1000 / SIM_HZ;
  while (acc >= STEP) {
    acc -= STEP;
    frameLogic();
    players.forEach(p => p.update());
    players.forEach(p => p.animSprite());
    if (gameStarted && goalTimer === 0) separatePlayers();
    updateBall();
  }
  const sb = document.getElementById('btnBurst');   // sprint button fills with your stamina
  if (sb && userP) sb.style.background = `linear-gradient(to top, rgba(255,46,99,0.85) ${userP.stamina}%, rgba(23,31,51,0.85) ${userP.stamina}%)`;

  // Camera follow user, with selectable views
  if (gameStarted && userP) {
    const t = userP.mesh.position, V = VIEWS[viewIdx];
    camera.fov += (V.fov - camera.fov) * 0.08; camera.updateProjectionMatrix();
    camera.position.x += (t.x + V.o[0] - camera.position.x) * V.k;
    camera.position.y += (V.o[1] - camera.position.y) * 0.06;
    camera.position.z += (t.z + V.o[2] - camera.position.z) * V.k;
    camera.lookAt(t.x + V.l[0], 1.2, t.z + V.l[2]);
  }

  renderer.render(scene, camera);
}

init();
