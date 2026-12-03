// DOM Games – 3D Soccer (Three.js)
// Put this file in the "js" folder of your Domgames repo

let scene, camera, renderer;
let ball, players = [];
let keys = {};
let gameStarted = false;
let score = { home: 0, away: 0 };
let goalTimer = 0;               // counts down after a goal (ball stays in the net)
let goalSide = 0;                // which goal the ball went into (+1 or -1)
const joy = { x: 0, z: 0 };      // touch stick position, -1 to 1
const scoreEl = document.getElementById('score');
const infoEl = document.getElementById('info');
const INFO_PLAYING = 'Playing… Arrow keys / WASD or left stick to move • Space or Kick to shoot • Shift or Burst to sprint';

// Starting spots. Blue = home (you + 2 teammates), attacks the right goal.
// Red = away (computer), attacks the left goal.
// Your squad: Wisdom (striker, you), K Rejoice (right wing), K Mapalo (central midfield)
const HOME_SPOTS = [[-3, 0], [-7, 7], [-10, -1]];
const AWAY_SPOTS = [[5, 1], [9, 4], [6, -5]];
const HOME_INFO = [
  { name: 'Wisdom', role: 'ST' },
  { name: 'K Rejoice', role: 'RW' },
  { name: 'K Mapalo', role: 'CMD' }
];
const AWAY_NAMES = ['Red 9', 'Red 7', 'Red 4'];

class Player {
  constructor(color, x, z, isUser = false, team = 'home', label = '', role = '') {
    this.isUser = isUser;
    this.team = team;
    this.dir = team === 'home' ? 1 : -1;       // direction this team attacks along x
    this.role = role;
    this.speed = isUser ? 0.17 : (role === 'RW' ? 0.14 : 0.12);  // Wisdom is quickest, Rejoice is the fastest teammate
    this.kickCooldown = 0;
    this.burstTimer = 0;                       // Burst: short sprint
    this.burstCooldown = 0;
    this.home = new THREE.Vector2(x, z);       // formation spot
    this.mesh = this.createMesh(color, label);
    this.mesh.position.set(x, 0, z);
    if (label) this.mesh.add(makeLabel(label, isUser));
    scene.add(this.mesh);
  }

  createMesh(color, label) {
    const g = new THREE.Group();

    // Body
    const body = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.32, 0.85, 4, 8),
      new THREE.MeshStandardMaterial({ color, roughness: 0.7 })
    );
    body.position.y = 0.85;
    body.castShadow = true;
    g.add(body);

    // Head: shaded face portrait on a billboard in front of a hair-coloured skull
    const nm = (label || 'Player').replace(/ (ST|RW|CMD)$/, '');
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.36, 20, 20),
      new THREE.MeshStandardMaterial({ color: 0x1a1210, roughness: 0.8 })
    );
    head.position.y = 1.85;
    head.castShadow = true;
    g.add(head);
    const faceTex = new THREE.CanvasTexture(window.FACEB(nm));
    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(1.0, 1.0),
      new THREE.MeshBasicMaterial({ map: faceTex, transparent: true })
    );
    face.position.set(0, 1.8, 0.3);
    g.add(face);
    const faceBack = face.clone();
    faceBack.rotation.y = Math.PI; faceBack.position.z = -0.3; faceBack.material = new THREE.MeshBasicMaterial({ color: 0x120c0a, transparent: true, opacity: 0 });
    g.add(faceBack);

    return g;
  }

  reset() {
    this.mesh.position.set(this.home.x, 0, this.home.y);
    this.kickCooldown = 0;
  }

  moveToward(tx, tz, stopDist) {
    const p = this.mesh.position;
    const dx = tx - p.x, dz = tz - p.z;
    const d = Math.hypot(dx, dz);
    if (d > stopDist) {
      p.x += (dx / d) * this.speed;
      p.z += (dz / d) * this.speed;
      this.mesh.rotation.y = Math.atan2(dx, dz);
    }
  }

  update() {
    if (!gameStarted || goalTimer > 0) return;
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

    const sp = this.speed * (this.burstTimer > 0 ? 1.7 : 1);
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
    } else if ((dx || dz) && ball.position.y < 0.7) {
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

  updateAI() {
    const p = this.mesh.position;
    const mates = players.filter(o => o.team === this.team);

    // Who on my team goes for the ball? The closest computer player.
    // If you are already close to the ball, your teammates leave it to you.
    const user = mates.find(m => m.isUser);
    const userHasBall = user && user.mesh.position.distanceTo(ball.position) < 2.5;
    let closest = null;
    let best = Infinity;
    if (!userHasBall) {
      for (const m of mates) {
        if (m.isUser) continue;
        const d = m.mesh.position.distanceTo(ball.position);
        if (d < best) { best = d; closest = m; }
      }
    }

    if (closest === this) {
      // Chase the ball (a little ahead of where it is going)
      const v = ball.userData.vel;
      this.moveToward(ball.position.x + v.x * 6, ball.position.z + v.z * 6, 0.2);

      // Close enough: kick toward the other goal
      // (when Wisdom has the ball close to his feet, tackles only work now and then)
      const carried = user && user.mesh.position.distanceTo(ball.position) < 1.6;
      const tackle = carried ? 0.04 : 0.6;
      if (p.distanceTo(ball.position) < 1.6 && this.kickCooldown === 0 && Math.random() < tackle) {
        const goalX = this.dir * 24.2;
        const goalZ = (Math.random() - 0.5) * 8;
        const dir = new THREE.Vector3(goalX - ball.position.x, 0, goalZ - ball.position.z).normalize();
        const power = this.role === 'CMD' ? 0.42 : 0.34;   // Mapalo: long pass
        ball.userData.vel.set(dir.x * power, 0.07, dir.z * power);
        ball.userData.noDribble = 25;
        this.kickCooldown = 60;
      }
    } else {
      // Hold shape, shifted toward the ball
      this.holdShape(userHasBall ? 0.25 : 0.4);
    }
  }

  holdShape(follow) {
    const bx = ball.position.x, bz = ball.position.z;
    const tx = this.home.x + (bx - this.home.x) * follow;
    const zf = this.role === 'RW' ? 0.3 : 0.8;   // the winger stays wide
    const tz = this.home.y + (bz - this.home.y) * follow * zf;
    this.moveToward(tx, tz, 0.5);
  }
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
    players.push(new Player(0xe74c3c, AWAY_SPOTS[i][0], AWAY_SPOTS[i][1], false, 'away', name, ''));
  });

  // Events
  addEventListener('resize', onResize);
  addEventListener('keydown', e => { keys[e.key] = true; if (e.code === 'Space') kick(); if (e.key === 'Shift') burst(); });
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
  if (burstBtn) burstBtn.addEventListener('pointerdown', e => { e.preventDefault(); burst(); });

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
  const user = players[0];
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
  }
}

// Burst: a short sprint, then a pause before you can use it again
function burst() {
  if (!gameStarted || goalTimer > 0) return;
  const user = players[0];
  if (user.burstCooldown === 0) {
    user.burstTimer = 40;
    user.burstCooldown = 150;
  }
}

function updateBall() {
  const v = ball.userData.vel;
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
    scoreEl.textContent = `Home ${score.home} - ${score.away} Away`;
    goalSide = ball.position.x > 0 ? 1 : -1;
    goalTimer = 110;
    infoEl.textContent = goalSide > 0 ? 'GOAL! Home scores' : 'GOAL! Away scores';
    return;
  }

  // Out of bounds reset
  if (Math.abs(ball.position.x) > 27 || Math.abs(ball.position.z) > 16) {
    resetBall();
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

function animate() {
  requestAnimationFrame(animate);

  players.forEach(p => p.update());
  if (gameStarted && goalTimer === 0) separatePlayers();
  updateBall();

  // Camera follow user, with selectable views
  if (gameStarted && players[0]) {
    const t = players[0].mesh.position, V = VIEWS[viewIdx];
    camera.fov += (V.fov - camera.fov) * 0.08; camera.updateProjectionMatrix();
    camera.position.x += (t.x + V.o[0] - camera.position.x) * V.k;
    camera.position.y += (V.o[1] - camera.position.y) * 0.06;
    camera.position.z += (t.z + V.o[2] - camera.position.z) * V.k;
    camera.lookAt(t.x + V.l[0], 1.2, t.z + V.l[2]);
  }

  renderer.render(scene, camera);
}

init();
