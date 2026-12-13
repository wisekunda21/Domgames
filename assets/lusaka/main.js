import * as THREE from "../../dom-after-dark/assets/three.module.js";
import { loadActor, mobile } from "./characters.js";
import { CityWorld, nearestRoad } from "./world.js";
import { Traffic } from "./traffic.js";
import { Population } from "./population.js";
import { Effects } from "./fx.js";
import { CityAudio } from "./audio.js";
import { Input } from "./input.js";
import { readSave, writeSave, SAVE_KEY } from "./save.js";
import {
  DISTRICTS,
  ROADS,
  PLACES,
  MISSIONS,
  DIALOGUES,
  STORY_CHARACTERS,
  POLICE_LINES,
} from "./world-data.js";

/* LUSAKA HUSTLE — COPPER ROADS.
   Readable native ES modules. No build step, network API, CDN or second soundtrack.
   Coordinates and people are fictional; district names provide a sense of place. */
const $ = (id) => document.getElementById(id),
  clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z),
  turn = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
const escapeHTML = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const cash = (n) => "K " + Math.floor(n).toLocaleString("en-GB");
const state = readSave(),
  audio = new CityAudio(state.settings);
const weaponData = {
  fists: {
    title: "Fists",
    mag: 0,
    reserve: 0,
    damage: 24,
    range: 2.6,
    cooldown: 0.48,
    reload: 0,
    cost: 0,
  },
  pistol: {
    title: "Pistol",
    mag: 12,
    reserve: 48,
    damage: 29,
    range: 58,
    cooldown: 0.31,
    reload: 1.3,
    cost: 400,
  },
  shotgun: {
    title: "Shotgun",
    mag: 6,
    reserve: 24,
    damage: 78,
    range: 28,
    cooldown: 0.85,
    reload: 1.8,
    cost: 900,
  },
  rifle: {
    title: "Rifle",
    mag: 24,
    reserve: 96,
    damage: 23,
    range: 82,
    cooldown: 0.14,
    reload: 1.6,
    cost: 1500,
  },
};
Object.keys(weaponData).forEach((key) => {
  if (!state.ammo[key] || typeof state.ammo[key] !== "object")
    state.ammo[key] = {
      loaded: weaponData[key].mag,
      reserve: weaponData[key].reserve,
    };
});
let renderer,
  scene,
  camera,
  world,
  traffic,
  population,
  fx,
  playerActor,
  playerWeapon,
  input,
  clock;
const player = {
  x: state.foot.x,
  z: state.foot.z,
  y: 0,
  heading: state.foot.heading,
  hp: state.health,
  stamina: 100,
  vy: 0,
  speed: 0,
  weapon: "fists",
  car: null,
  action: 0,
  actionName: "",
  cooldown: 0,
  reload: 0,
  invulnerable: 0,
  landing: 0,
};
let running = false,
  paused = false,
  ready = false,
  time = 0,
  lastSave = 0,
  hudTimer = 0,
  toastTimer = 0,
  subtitleTimer = 0,
  hitTimer = 0,
  captionBusy = false,
  menuMode = "",
  cameraYaw = Math.PI,
  cameraPitch = 0.23,
  cameraFar = false,
  cameraInitialized = false,
  lastArea = "",
  waypoint = null;
let wanted = 0,
  heat = 0,
  search = 0,
  lastCrime = { x: 0, z: 0 },
  policeSpawnTime = 0,
  arrestProgress = 0,
  wasted = false,
  mission = null,
  missionStep = 0,
  missionElapsed = 0,
  missionSpawned = false,
  missionOpponents = [],
  missionReplay = false,
  escort = null,
  missionBusy = false,
  vehicleTransition = 0,
  enteringCar = null;
const visited = new Set(state.visited),
  completed = new Set(state.completed),
  replayCounts = {};
const crimeWeight = {
  assault: 1,
  shooting: 1,
  theft: 1,
  killing: 2,
  robbery: 3,
  officer: 2,
};
function toast(text) {
  $("toast").textContent = text;
  $("toast").classList.add("show");
  toastTimer = 3.4;
}
function subtitle(speaker, text, spoken) {
  $("speaker").textContent = speaker;
  $("spoken").textContent = text;
  $("subtitle").hidden = false;
  subtitleTimer = Math.max(4, Math.min(11, text.length * 0.055));
  if (spoken !== false) {
    const character = STORY_CHARACTERS.find(
      (person) => person.name === speaker,
    );
    audio.speak(text, speaker, character ? character.voice : null);
  }
}
function save(quiet) {
  state.health = player.hp;
  state.foot = { x: player.x, z: player.z, heading: player.heading };
  state.visited = Array.from(visited);
  state.completed = Array.from(completed);
  state.activeMission = mission
    ? { id: mission.id, step: missionStep, elapsed: missionElapsed }
    : null;
  const okay = writeSave(state);
  if (!quiet)
    toast(
      okay ? "Career saved." : "Saving is unavailable in this browser session.",
    );
  return okay;
}
function action(name, duration) {
  player.action = duration;
  player.actionName = name;
  playerActor.restart(name, true, duration);
}
function stopMusic() {
  try {
    if (window.DOMMusic) DOMMusic.stop();
  } catch (error) {}
}
function exitGame() {
  save(true);
  audio.stop();
  stopMusic();
  location.href = "index.html";
}
window.addEventListener("pagehide", () => {
  if (ready) save(true);
  audio.stop();
  stopMusic();
});
window.addEventListener("visibilitychange", () => {
  if (document.hidden && running && !paused && !wasted) {
    openMenu("pause");
    audio.hold();
  }
});
document.querySelectorAll(".exit-link").forEach((a) =>
  a.addEventListener("click", (e) => {
    e.preventDefault();
    exitGame();
  }),
);

async function boot() {
  try {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xc5ba9b);
    scene.fog = new THREE.Fog(0xc5ba9b, 130, 295);
    camera = new THREE.PerspectiveCamera(
      57,
      innerWidth / innerHeight,
      0.1,
      440,
    );
    renderer = new THREE.WebGLRenderer({
      canvas: $("view"),
      antialias: !mobile,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(
      Math.min(
        devicePixelRatio || 1,
        mobile ? 1 : 1.5,
      ),
    );
    renderer.setSize(innerWidth, innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = !mobile;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    scene.add(new THREE.HemisphereLight(0xe5eee4, 0x695a3b, 2.25));
    const sun = new THREE.DirectionalLight(0xffd29b, 2.4);
    sun.position.set(-55, 90, 45);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -35;
    sun.shadow.camera.right = 35;
    sun.shadow.camera.top = 35;
    sun.shadow.camera.bottom = -35;
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 210;
    sun.shadow.bias = -0.001;
    scene.add(sun, sun.target);
    scene.userData.sun = sun;
    world = new CityWorld(scene);
    traffic = new Traffic(scene, world);
    fx = new Effects(scene);
    population = new Population(scene, world, (who, line, spoken) => {
      if (running && !captionBusy && !paused) subtitle(who, line, spoken);
    });
    input = new Input($("view"), handleAction);
    const playerPromise = loadActor(
      "assets/lusaka/people/wisdom.glb",
    ).then((actor) => {
      playerActor = actor;
      scene.add(actor.root);
      actor.root.position.set(player.x, 0, player.z);
      playerWeapon = actor.setWeapon("fists");
    });
    await Promise.all([playerPromise, population.load()]);
    if (state.outfit !== "original") applyOutfit(state.outfit);
    world.update(player.x, player.z);
    clock = new THREE.Clock();
    ready = true;
    $("boot").textContent = state.migrated
      ? "Your earlier money, possessions and position have been carried forward."
      : "Original characters · 13 districts · 3 towns · A connected story";
    $("start").disabled = false;
    $("start").textContent = "Enter Lusaka";
    if (state.first) $("continue").hidden = false;
    document.body.dataset.state = "intro";
    $("start").addEventListener("click", () => start(false));
    $("continue").addEventListener("click", () => start(true));
    $("settingsBtn").addEventListener("click", () => openMenu("pause"));
    $("close").addEventListener("click", closeMenu);
    $("miniBtn").addEventListener("click", () => openMenu("map"));
    $("respawn").addEventListener("click", respawn);
    document.addEventListener("pointerdown", () => audio.unlock(), {
      once: true,
    });
    document.addEventListener("keydown", () => audio.unlock(), { once: true });
    window.addEventListener("resize", resize);
    window.addEventListener("orientationchange", resize);
    if (new URLSearchParams(location.search).get("test") === "1")
      installTestAPI();
    requestAnimationFrame(loop);
  } catch (error) {
    console.error("Lusaka Hustle load failed:", error);
    $("boot").textContent =
      "A local game file could not load. Reload to retry; your career is safe.";
    $("start").disabled = false;
    $("start").textContent = "Reload city";
    $("start").onclick = () => location.reload();
  }
}
function resize() {
  if (!renderer) return;
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  if (menuMode === "map") drawFullMap();
}
function start(continuing) {
  audio.unlock();
  $("intro").hidden = true;
  $("hud").hidden = false;
  document.body.dataset.state = "play";
  running = true;
  paused = false;
  player.invulnerable = 5;
  state.first = true;
  cameraYaw = player.heading + Math.PI;
  cameraInitialized = false;
  population.distribute(player, true);
  if (continuing && state.activeMission) {
    const m = MISSIONS.find((v) => v.id === state.activeMission.id);
    if (m) {
      mission = m;
      missionStep = Math.min(m.steps.length - 1, state.activeMission.step);
      missionElapsed = state.activeMission.elapsed;
      prepareStep();
    }
  }
  if (!continuing && !mission && !completed.size) {
    dialogue("welcome", () => briefing(MISSIONS[0]));
  } else if (!mission) {
    toast("Welcome back. J opens your mission log.");
  }
  if (state.migrated)
    toast(
      "Your earlier career has been migrated. Copper Roads begins a new story.",
    );
  save(true);
}
function closeMenu() {
  if (wasted) return;
  $("menu").hidden = true;
  $("menu").querySelector(".menu-panel").classList.remove("map-panel");
  menuMode = "";
  paused = false;
  captionBusy = false;
  input.reset();
  input.enabled = true;
  document.body.dataset.state = running ? "play" : "intro";
  audio.cancelVoice();
}
function showPanel(title, body, mode) {
  if (!ready) return;
  paused = true;
  menuMode = mode || "dialogue";
  captionBusy = true;
  input.reset();
  input.enabled = false;
  audio.hold();
  $("menu").hidden = false;
  $("menu-title").textContent = title;
  $("menu-body").innerHTML = body;
  $("tabs").innerHTML = "";
  $("feedback").textContent = "";
  $("menu")
    .querySelector(".menu-panel")
    .classList.toggle("map-panel", mode === "map");
  document.body.dataset.state = "menu";
}
function openMenu(mode) {
  if (!running || wasted) return;
  if (mode === "pause") {
    showPanel(
      "Field guide",
      `<p>Your corner of the city. Take a breath, save your career or choose your next move.</p><div class="actions"><button class="primary" id="resumeGame">Resume</button><button class="secondary" id="saveGame">Save career</button><button class="secondary" id="exitGame">Exit to DOM Games</button></div><h3>Explore the city</h3><p>WASD / arrows move · Shift sprint · Space jump · E interact · F enter / exit a vehicle · drag the view to turn the camera. Left mouse / B attacks, right mouse aims, R reloads, Q opens weapons, K kicks, H horns.</p><p class="menu-note">All districts and towns are reachable by road. Fast travel opens only after a first visit. Your story progress unlocks equipment and further jobs.</p>`,
      "pause",
    );
    $("resumeGame").onclick = closeMenu;
    $("saveGame").onclick = () => save(false);
    $("exitGame").onclick = exitGame;
    tabs("pause");
  } else if (mode === "settings") settings();
  else if (mode === "map") mapMenu();
  else if (mode === "missions") missionLog();
  else if (mode === "weapons") weaponMenu();
}
function tabs(active) {
  $("tabs").innerHTML = ["pause", "missions", "map", "settings"]
    .map(
      (t) =>
        '<button class="chip ' +
        (t === active ? "active" : "") +
        '" data-tab="' +
        t +
        '">' +
        {
          pause: "Overview",
          missions: "Mission log",
          map: "City map",
          settings: "Settings",
        }[t] +
        "</button>",
    )
    .join("");
  $("tabs")
    .querySelectorAll("button")
    .forEach((b) => (b.onclick = () => openMenu(b.dataset.tab)));
}
function settings() {
  showPanel(
    "Settings",
    `<div class="row"><label for="masterVolume">Master volume</label><input id="masterVolume" data-volume="master" type="range" min="0" max="100" value="${state.settings.master * 100}"></div><div class="row"><label for="effectsVolume">Effects volume</label><input id="effectsVolume" data-volume="effects" type="range" min="0" max="100" value="${state.settings.effects * 100}"></div><div class="row"><label for="musicVolume">Music volume</label><input id="musicVolume" data-volume="music" type="range" min="0" max="100" value="${state.settings.music * 100}"></div><div class="row"><label for="voiceVolume">Voice volume</label><input id="voiceVolume" data-volume="voice" type="range" min="0" max="100" value="${state.settings.voice * 100}"></div><div class="row"><label for="voiceOn">Spoken dialogue<small>Subtitles always remain on.</small></label><input id="voiceOn" type="checkbox" ${state.settings.voiceOn ? "checked" : ""}></div><div class="row"><label for="extraGraphic">Extra Graphic<small>Stylised blood splashes and ground decals.</small></label><input id="extraGraphic" type="checkbox" ${state.settings.extraGraphic ? "checked" : ""}></div><p class="menu-note">The city always uses High visuals, with a capped render resolution, instanced scenery, streaming and distance culling. Device speech voices vary and do not reproduce a Zambian accent. ${audio.available ? "English speech voices are available." : "No English voice is available here; dialogue uses subtitles."}</p><div class="actions"><button class="primary" id="settingsDone">Done</button><button class="secondary" data-dom-music-toggle>Music on / off</button></div>`,
    "settings",
  );
  tabs("settings");
  $("menu-body")
    .querySelectorAll("[data-volume]")
    .forEach(
      (el) =>
        (el.oninput = () => {
          state.settings[el.dataset.volume] = Number(el.value) / 100;
          audio.apply();
          save(true);
        }),
    );
  $("voiceOn").onchange = (e) => {
    state.settings.voiceOn = e.target.checked;
    audio.apply();
    save(true);
  };
  $("extraGraphic").onchange = (e) => {
    state.settings.extraGraphic = e.target.checked;
    fx.update(0, e.target.checked);
    save(true);
  };
  $("settingsDone").onclick = closeMenu;
}
function handleAction(name) {
  if (!ready || !running || wasted) return;
  if (name === "pause") {
    if (paused) closeMenu();
    else openMenu("pause");
    return;
  }
  if (paused) {
    if (
      menuMode === "weapons" &&
      weaponData[name] &&
      state.weapons.indexOf(name) >= 0
    ) {
      equip(name);
      closeMenu();
    }
    return;
  }
  audio.unlock();
  if (name === "map" || name === "missions" || name === "weapons") {
    openMenu(name);
    return;
  }
  if (name === "interact") interact();
  else if (name === "vehicle") vehicle();
  else if (name === "reload") reload();
  else if (name === "fire") attack(false);
  else if (name === "punch") attack(true);
  else if (name === "kick") attack(true, true);
  else if (name === "jump") jump();
  else if (name === "camera") {
    cameraFar = !cameraFar;
    cameraYaw = player.heading + Math.PI;
    toast(cameraFar ? "Wide follow camera" : "Close follow camera");
  } else if (name === "horn") {
    if (player.car) {
      audio.play("horn");
      if (player.car.type === "patrol") {
        player.car.siren = !player.car.siren;
        toast(player.car.siren ? "Patrol siren on" : "Patrol siren off");
      }
    }
  } else if (weaponData[name]) equip(name);
}

// Branching conversations apply durable consequences exactly once per selected choice.
function dialogue(id, onFinish) {
  const script = DIALOGUES[id];
  if (!script) {
    if (onFinish) onFinish();
    return;
  }
  let nodeId = script.start;
  const draw = () => {
    const node = script.nodes[nodeId];
    showPanel(
      script.speaker,
      '<p class="dialogue-line">“' +
        escapeHTML(node.text) +
        '”</p><div id="dialogueChoices"></div>',
      "dialogue",
    );
    subtitle(script.speaker, node.text, true);
    $("dialogueChoices").innerHTML = node.choices
      .map(
        (choice, i) =>
          '<button class="choice" data-choice="' +
          i +
          '">' +
          escapeHTML(choice.text) +
          "</button>",
      )
      .join("");
    $("dialogueChoices")
      .querySelectorAll("button")
      .forEach(
        (button) =>
          (button.onclick = () => {
            const index = Number(button.dataset.choice),
              choice = node.choices[index],
              key = "dialogue:" + id + ":" + nodeId + ":" + index,
              effects = choice.effects || {};
            if (!state.choices[key]) {
              state.cash = Math.max(0, state.cash + (effects.money || 0));
              state.rep = Math.max(0, state.rep + (effects.rep || 0));
              if (effects.wanted) addCrime("assault", effects.wanted);
              if (effects.discount)
                state.choices.marketDiscount = effects.discount;
              if (effects.flag) state.choices[effects.flag] = true;
              state.choices[key] = true;
              save(true);
            }
            if (choice.end) {
              closeMenu();
              if (onFinish) onFinish();
            } else {
              nodeId = choice.next;
              draw();
            }
          }),
      );
  };
  draw();
}
function briefing(m, replay) {
  showPanel(
    m.title,
    '<div class="eyebrow">' +
      escapeHTML(m.giver) +
      " / " +
      (replay ? "REPLAY" : "BRIEFING") +
      '</div><p class="dialogue-line">' +
      escapeHTML(m.briefing) +
      "</p><p>Reward: <b>" +
      cash(m.reward) +
      "</b> · Reputation +" +
      m.rep +
      (m.failureTime
        ? " · Time limit " + Math.round(m.failureTime / 60) + " minutes"
        : "") +
      '</p><div class="actions"><button class="primary" id="acceptMission">Accept job</button><button class="secondary" id="declineMission">Later</button></div>',
    "briefing",
  );
  subtitle(m.giver, m.briefing, true);
  $("acceptMission").onclick = () => {
    closeMenu();
    startMission(m, !!replay);
  };
  $("declineMission").onclick = closeMenu;
}
function nextStory() {
  return MISSIONS.find((m) => !m.side && !completed.has(m.id));
}
function canStart(m) {
  const next = nextStory();
  return (
    completed.has(m.id) ||
    (!m.side && next && next.id === m.id) ||
    (m.side &&
      m.chapter <= (completed.size >= 9 ? 3 : completed.size >= 4 ? 2 : 1))
  );
}
function missionLog() {
  showPanel(
    "Copper Roads",
    `<p>A missing delivery becomes a fight for the cooperative’s future. Your choices, money, reputation and equipment carry forward.</p><div id="missionCards"></div>`,
    "missions",
  );
  tabs("missions");
  $("missionCards").innerHTML = MISSIONS.map((m) => {
    const done = completed.has(m.id),
      allowed = canStart(m);
    return (
      '<article class="mission-card ' +
      (done ? "done" : "") +
      '"><span class="badge">' +
      (mission && mission.id === m.id
        ? "ACTIVE"
        : done
          ? "COMPLETED"
          : m.side
            ? "SIDE JOB"
            : "CHAPTER " + m.chapter) +
      "</span><h3>" +
      escapeHTML(m.title) +
      "</h3><p>" +
      escapeHTML(m.giver) +
      " · " +
      cash(m.reward) +
      " · " +
      m.steps.length +
      ' objectives</p><button class="menu-button" data-mission="' +
      m.id +
      '" ' +
      (!allowed ? "disabled" : "") +
      ">" +
      (done
        ? "Replay briefing"
        : mission && mission.id === m.id
          ? "Read current briefing"
          : allowed
            ? "Read briefing"
            : "Complete earlier story jobs") +
      "</button></article>"
    );
  }).join("");
  $("missionCards")
    .querySelectorAll("button")
    .forEach(
      (b) =>
        (b.onclick = () => {
          const m = MISSIONS.find((v) => v.id === b.dataset.mission);
          if (mission && mission.id !== m.id) {
            showPanel(
              "Change job?",
              '<p>Your current job will restart from its briefing when you return. Completed jobs and your career remain saved.</p><div class="actions"><button class="primary" id="switchJob">Switch job</button><button class="secondary" id="keepJob">Keep current job</button></div>',
              "missions",
            );
            $("switchJob").onclick = () => {
              endMission(false, "Job put aside.");
              briefing(m, completed.has(m.id));
            };
            $("keepJob").onclick = missionLog;
          } else briefing(m, completed.has(m.id));
        }),
    );
}
function startMission(m, replay) {
  population.deactivateMission();
  mission = m;
  missionStep = 0;
  missionElapsed = 0;
  missionReplay = !!replay;
  missionBusy = false;
  escort = null;
  prepareStep();
  toast(m.title + " accepted.");
  save(true);
}
function prepareStep() {
  missionSpawned = false;
  missionOpponents = [];
  missionBusy = false;
  if (!mission) return;
  const step = mission.steps[missionStep];
  if (!step) {
    finishMission();
    return;
  }
  const place = PLACES.find((p) => p.id === step.place);
  waypoint = place ? { x: place.x, z: place.z, name: place.name } : null;
  if (step.type === "escape" && wanted === 0) addCrime("shooting", 2);
  if (step.type === "escort" && !escort) escort = population.companion(player);
}
function advanceStep() {
  if (!mission) return;
  const previous = mission.steps[missionStep];
  missionStep++;
  audio.play("cash");
  if (missionStep >= mission.steps.length) finishMission();
  else {
    prepareStep();
    toast("Objective complete. " + mission.steps[missionStep].text);
    save(true);
  }
}
function finishMission() {
  if (!mission) return;
  const m = mission,
    replayed = missionReplay || completed.has(m.id),
    reward = Math.round(m.reward * (replayed ? 0.25 : 1));
  state.cash += reward;
  if (!replayed) {
    state.rep += m.rep;
    completed.add(m.id);
    state.jobsDone++;
    if (m.unlock) {
      state.choices["unlocked:" + m.unlock] = true;
      if (weaponData[m.unlock] && state.weapons.indexOf(m.unlock) < 0) {
        state.weapons.push(m.unlock);
        state.ammo[m.unlock] = {
          loaded: weaponData[m.unlock].mag,
          reserve: weaponData[m.unlock].reserve,
        };
      }
    }
  }
  population.deactivateMission();
  mission = null;
  escort = null;
  waypoint = null;
  save(true);
  audio.play("success");
  showPanel(
    m.ending ? "COPPER ROADS" : "Job complete",
    '<div class="eyebrow">' +
      escapeHTML(m.title) +
      '</div><p class="dialogue-line">' +
      escapeHTML(
        m.ending ||
          "The work is done. The cooperative remembers who showed up.",
      ) +
      "</p><p>" +
      cash(reward) +
      " received · Reputation " +
      state.rep +
      (m.unlock && !replayed ? " · Unlocked: " + escapeHTML(m.unlock) : "") +
      '</p><div class="actions"><button class="primary" id="returnCity">Return to the city</button><button class="secondary" id="nextBriefing">Mission log</button></div>',
    "debrief",
  );
  $("returnCity").onclick = closeMenu;
  $("nextBriefing").onclick = missionLog;
}
function endMission(success, reason) {
  if (success) {
    finishMission();
    return;
  }
  if (mission) {
    toast(reason || "Job failed. You can retry it from the mission log.");
    population.deactivateMission();
    mission = null;
    escort = null;
    waypoint = null;
    save(true);
  }
}
function updateMission(dt) {
  if (!mission) return;
  missionElapsed += dt;
  const step = mission.steps[missionStep],
    place = PLACES.find((p) => p.id === step.place);
  if (mission.failureTime && missionElapsed > mission.failureTime) {
    endMission(false, "Time ran out. Restart this job from the mission log.");
    audio.play("fail");
    return;
  }
  if (escort && !escort.alive) {
    endMission(false, "The witness was lost. Retry Safe Passage from the log.");
    return;
  }
  if (step.type === "fight" && place) {
    if (!missionSpawned && distance(player, place) < 65) {
      missionOpponents = population.spawnOpponents(
        place.x,
        place.z,
        step.count || 3,
        step.target === "armedGang",
      );
      missionSpawned = true;
      subtitle(
        "Brass Circle enforcer",
        "This yard is closed. Walk away.",
        true,
      );
    }
    if (missionSpawned && missionOpponents.every((p) => !p.alive))
      advanceStep();
  } else if (step.type === "escape" && wanted === 0) advanceStep();
}
function interactMission() {
  if (!mission || missionBusy) return false;
  const step = mission.steps[missionStep],
    place = PLACES.find((p) => p.id === step.place);
  if (!place || distance(player, place) > 9) return false;
  if (["fight", "escape"].indexOf(step.type) >= 0) {
    toast(step.text);
    return true;
  }
  if (
    (step.type === "drive" || step.type === "race") &&
    (!player.car || Math.abs(player.car.speed) > 2.2)
  ) {
    toast("Arrive in a vehicle and stop beside the marker.");
    return true;
  }
  if (
    step.type === "escort" &&
    (!escort || !escort.alive || distance(player, escort) > 13)
  ) {
    toast("Wait for the witness to reach you.");
    return true;
  }
  if (mission.dialogue && missionStep === 0) {
    missionBusy = true;
    dialogue(mission.dialogue, () => {
      missionBusy = false;
      advanceStep();
    });
    return true;
  }
  if (step.type === "rob") {
    showPanel(
      "Recover the ledger",
      '<p>The locked cabinet holds the cooperative’s records. Taking them triggers a police response. Keep the ledger safe until the search ends.</p><div class="actions"><button class="primary" id="takeLedger">Take the ledger</button><button class="secondary" id="leaveLedger">Leave for now</button></div>',
      "robbery",
    );
    $("takeLedger").onclick = () => {
      closeMenu();
      addCrime("robbery", 3);
      state.choices.ledger = true;
      advanceStep();
    };
    $("leaveLedger").onclick = closeMenu;
    return true;
  }
  subtitle(
    place.npc,
    step.type === "deliver"
      ? "Zikomo. Everything is here. I will let the others know."
      : step.type === "drive"
        ? "We are ready. A steady journey is all we need."
        : "Thank you for coming. Here is what you need for the next part.",
    true,
  );
  advanceStep();
  return true;
}

function nearestPlace(radius) {
  let best = null,
    d = radius;
  PLACES.forEach((p) => {
    const n = distance(player, p);
    if (n < d) {
      d = n;
      best = p;
    }
  });
  return best;
}
function interact() {
  if (interactMission()) return;
  const place = nearestPlace(player.car ? 9 : 6.5);
  if (place) {
    shop(place);
    return;
  }
  const person = population.people
    .filter(
      (p) =>
        p.active && p.alive && p.role !== "gang" && distance(player, p) < 3.5,
    )
    .sort((a, b) => distance(player, a) - distance(player, b))[0];
  if (person) {
    if (person.role === "police") {
      if (wanted) {
        busted();
        return;
      }
      dialogue("police");
      return;
    }
    person.talk = 5;
    const lines = [
      "The stalls are busiest before sunset. I am taking this shopping home.",
      "The highway is long. Check your fuel before you leave town.",
      "A small business still needs someone to keep a promise.",
      "I have a cousin in Chongwe. We take the Great East Road when we visit.",
    ];
    showPanel(
      person.name,
      '<p class="dialogue-line">' +
        lines[Number(person.id.split("-")[1]) % lines.length] +
        '</p><button class="primary" id="endChat">Take care</button>',
      "dialogue",
    );
    subtitle(
      person.name,
      lines[Number(person.id.split("-")[1]) % lines.length],
      true,
    );
    $("endChat").onclick = closeMenu;
    return;
  }
  toast(
    "Walk up to a shop, person or gold objective marker. F enters a nearby car.",
  );
}
function purchase(price, callback, description) {
  const discount = Number(state.choices.marketDiscount) || 0,
    actual = Math.ceil(price * (1 - discount));
  if (state.cash < actual) {
    $("feedback").textContent =
      "You need " +
      cash(actual) +
      ". Complete a courier job or taxi run first.";
    return;
  }
  state.cash -= actual;
  state.choices.marketDiscount = 0;
  if (callback) callback();
  audio.play("cash");
  save(true);
  $("feedback").textContent = description + " · Paid " + cash(actual) + ".";
  updateHUD();
}
function shop(place) {
  audio.play("door");
  let options = [],
    intro = place.description;
  const add = (label, fn, detail) => options.push({ label, fn, detail });
  const nearbyCar = () => player.car || traffic.nearest(player.x, player.z, 13);
  if (place.type === "mission") {
    const next = nextStory();
    if (next)
      add(
        "Hear the next briefing",
        () => briefing(next),
        next.giver + " · " + next.title,
      );
    add(
      "Open mission log",
      missionLog,
      "Story jobs, side jobs and completed mission replay.",
    );
    if (place.id === "dispatch")
      add("Talk to Naledi", () => dialogue("welcome"));
  }
  if (place.type === "market") {
    add(
      "Bargain with " + place.npc,
      () =>
        dialogue(
          DIALOGUES["market-" + place.district]
            ? "market-" + place.district
            : "market",
          () => shop(place),
        ),
      "Your choice can unlock a fair discount.",
    );
    add("Buy produce · K 25", () =>
      purchase(
        25,
        () => {
          state.groceries++;
          player.hp = clamp(player.hp + 15, 0, 100);
        },
        "Fresh produce added, vitality restored",
      ),
    );
    add("Buy water · K 12", () =>
      purchase(
        12,
        () => {
          state.water++;
          player.stamina = 100;
        },
        "Water bought, stamina restored",
      ),
    );
  }
  if (place.type === "grocery") {
    add("Groceries · K 18", () =>
      purchase(
        18,
        () => {
          state.groceries++;
          player.hp = clamp(player.hp + 10, 0, 100);
        },
        "Groceries added",
      ),
    );
    add("Water · K 12", () =>
      purchase(
        12,
        () => {
          state.water++;
          player.stamina = 100;
        },
        "Water added",
      ),
    );
  }
  if (place.type === "restaurant" || place.type === "bar") {
    add("Meal and soft drink · K 45", () =>
      purchase(
        45,
        () => {
          player.hp = clamp(player.hp + 40, 0, 100);
          player.stamina = 100;
        },
        "Meal enjoyed, vitality restored",
      ),
    );
    add("Ask about the neighbourhood", () => {
      subtitle(
        place.npc,
        place.type === "bar"
          ? "The courier desk has work. The market has stories. Keep your head clear and you will find your way."
          : "Sit for a moment. The next delivery can wait until you have eaten.",
        true,
      );
      $("feedback").textContent = "The conversation continues in subtitles.";
    });
  }
  if (place.type === "pharmacy" || place.type === "hospital") {
    add("Treatment · K 60", () =>
      purchase(
        60,
        () => {
          player.hp = 100;
        },
        "Fully treated",
      ),
    );
    add("First-aid pack · K 35", () =>
      purchase(
        35,
        () => {
          state.choices.medkits = (state.choices.medkits || 0) + 1;
        },
        "First-aid pack stored; E at a safe house can use it",
      ),
    );
  }
  if (place.type === "hardware") {
    add("Vehicle repair kit · K 80", () =>
      purchase(
        80,
        () => {
          state.choices.repairkits = (state.choices.repairkits || 0) + 1;
        },
        "Repair kit stored",
      ),
    );
    add("Use a repair kit", () => {
      const car = nearbyCar();
      if (!car) {
        $("feedback").textContent = "Bring a vehicle within 13 metres.";
        return;
      }
      if (!state.choices.repairkits) {
        $("feedback").textContent = "Buy a repair kit first.";
        return;
      }
      state.choices.repairkits--;
      car.hp = 100;
      save(true);
      $("feedback").textContent = "Vehicle repaired.";
    });
  }
  if (place.type === "mechanic") {
    add("Repair nearby vehicle · K 100", () => {
      const car = nearbyCar();
      if (!car) {
        $("feedback").textContent = "Park a vehicle beside the workshop.";
        return;
      }
      purchase(
        100,
        () => {
          car.hp = 100;
          car.paint.color.offsetHSL(0, 0, 0.04);
        },
        "Vehicle repaired",
      );
    });
    add("Talk to Mwila", () => dialogue("mechanic", () => shop(place)));
  }
  if (place.type === "petrol") {
    add("Top up 35% · K 50", () => {
      const car = nearbyCar();
      if (!car) {
        $("feedback").textContent = "Park a vehicle by a pump first.";
        return;
      }
      purchase(
        50,
        () => {
          car.fuel = clamp(car.fuel + 35, 0, 100);
        },
        "Fuel purchased: tank " + Math.round(car.fuel) + "%",
      );
    });
    add("Fill tank · K 120", () => {
      const car = nearbyCar();
      if (!car) {
        $("feedback").textContent = "Bring a vehicle to a pump.";
        return;
      }
      purchase(
        120,
        () => {
          car.fuel = 100;
        },
        "Tank filled",
      );
    });
  }
  if (place.type === "bank") {
    intro += " Your balance is " + cash(state.bank) + ".";
    add("ATM: deposit K 100", () => {
      if (state.cash < 100) {
        $("feedback").textContent = "Not enough cash to deposit.";
        return;
      }
      state.cash -= 100;
      state.bank += 100;
      save(true);
      audio.play("cash");
      shop(place);
    });
    add("ATM: withdraw K 100", () => {
      if (state.bank < 100) {
        $("feedback").textContent = "Your account balance is below K 100.";
        return;
      }
      state.bank -= 100;
      state.cash += 100;
      save(true);
      audio.play("cash");
      shop(place);
    });
    add(
      "Rob the bank",
      () => {
        if (player.weapon === "fists") {
          toast("A robbery requires an equipped firearm.");
          $("feedback").textContent =
            "You must equip a firearm before threatening the bank.";
          return;
        }
        if ((state.choices["robbed:" + place.id] || 0) > Date.now() - 90000) {
          $("feedback").textContent =
            "The shutters are locked after the last robbery.";
          return;
        }
        showPanel(
          "A serious choice",
          '<p>Robbing the bank brings a three-star police response and harms your reputation. You can still leave.</p><div class="actions"><button class="primary" id="robBank">Take the cash</button><button class="secondary" id="leaveBank">Walk away</button></div>',
          "robbery",
        );
        $("robBank").onclick = () => {
          state.cash += 700;
          state.rep = Math.max(0, state.rep - 4);
          state.choices["robbed:" + place.id] = Date.now();
          closeMenu();
          addCrime("robbery", 3);
          audio.play("cash");
          subtitle(
            place.npc,
            "The alarm is already on. Please, nobody needs to get hurt.",
            true,
          );
          save(true);
        };
        $("leaveBank").onclick = closeMenu;
      },
      "Illegal · police response · reputation loss",
    );
  }
  if (place.type === "weapons") {
    ["pistol", "shotgun", "rifle"].forEach((key) => {
      const w = weaponData[key];
      add(
        state.weapons.indexOf(key) >= 0
          ? "Ammunition for " + w.title + " · K 100"
          : w.title + " · " + cash(w.cost),
        () => {
          const owned = state.weapons.indexOf(key) >= 0;
          purchase(
            owned ? 100 : w.cost,
            () => {
              if (!owned) state.weapons.push(key);
              state.ammo[key].reserve += w.reserve;
              equip(key);
            },
            owned ? "Ammunition added" : w.title + " purchased",
          );
        },
      );
    });
  }
  if (place.type === "clothing") {
    ["indigo", "sienna", "olive", "gold"].forEach((name) =>
      add(name[0].toUpperCase() + name.slice(1) + " outfit · K 85", () =>
        purchase(
          85,
          () => {
            state.outfit = name;
            if (state.shirts.indexOf(name) < 0) state.shirts.push(name);
            applyOutfit(name);
          },
          "Outfit changed",
        ),
      ),
    );
  }
  if (place.type === "barber") {
    add("Freshen up · K 35", () =>
      purchase(
        35,
        () => {
          player.stamina = 100;
          state.rep++;
        },
        "A tidy-up and a new conversation: reputation +1",
      ),
    );
  }
  if (place.type === "phone") {
    add("Courier route update · K 30", () =>
      purchase(
        30,
        () => {
          const next = nextStory();
          state.rep++;
          if (next) {
            const p = PLACES.find((v) => v.id === next.steps[0].place);
            waypoint = { x: p.x, z: p.z, name: p.name };
          }
        },
        "Route marked and courier contacts updated",
      ),
    );
  }
  if (place.type === "house") {
    add("Rest and save", () => {
      if (wanted) {
        $("feedback").textContent = "Lose the police search before resting.";
        return;
      }
      player.hp = 100;
      player.stamina = 100;
      save(false);
      audio.play("success");
      $("feedback").textContent = "Rested. Your career is saved.";
    });
    if (state.choices.medkits)
      add("Use first-aid pack", () => {
        state.choices.medkits--;
        player.hp = 100;
        save(true);
        $("feedback").textContent = "First-aid used.";
      });
    if (place.id === "roma-house")
      add("Talk to Imani", () => dialogue("imani"));
    if (place.id === "chongwe-house")
      add("Talk to Chipo", () => dialogue("chipo"));
  }
  if (place.type === "police") {
    add("Speak to Officer Chileshe", () => dialogue("police"));
    if (wanted)
      add("Turn yourself in", () => {
        closeMenu();
        busted();
      });
  }
  if (place.type === "bus") {
    add("Find taxi and courier jobs", missionLog);
    add("Open visited destinations", () => openMenu("map"));
  }
  if (place.type === "stadium")
    add("Enter Unity Circuit", () =>
      briefing(MISSIONS.find((m) => m.id === "side-circuit")),
    );
  if (
    place.type === "church" ||
    place.type === "mosque" ||
    place.type === "school"
  ) {
    add("Offer supplies · K 25", () =>
      purchase(
        25,
        () => {
          state.rep += 2;
        },
        "Supplies donated: reputation +2",
      ),
    );
    add("Community delivery jobs", missionLog);
  }
  if (place.type === "park")
    add("Rest under the trees", () => {
      player.stamina = 100;
      player.hp = clamp(player.hp + 10, 0, 100);
      $("feedback").textContent =
        "A quiet moment restores stamina and a little vitality.";
    });
  if (!options.length) add("Ask about work", missionLog);
  showPanel(
    place.name,
    '<div class="eyebrow">' +
      escapeHTML(place.npc) +
      " / " +
      escapeHTML(place.type) +
      "</div><p>" +
      escapeHTML(intro) +
      '</p><div id="shopOptions"></div><button class="menu-button" id="leaveShop">Back to the street</button>',
    "shop",
  );
  $("shopOptions").innerHTML = options
    .map(
      (o, i) =>
        '<button class="choice" data-buy="' +
        i +
        '">' +
        escapeHTML(o.label) +
        (o.detail ? "<small>" + escapeHTML(o.detail) + "</small>" : "") +
        "</button>",
    )
    .join("");
  $("shopOptions")
    .querySelectorAll("button")
    .forEach((b) => (b.onclick = () => options[Number(b.dataset.buy)].fn()));
  $("leaveShop").onclick = closeMenu;
  subtitle(place.npc, place.description, true);
}
function applyOutfit(name) {
  const palettes = {
    original: 0,
    indigo: { shirt: "#334f87" },
    sienna: { shirt: "#b66841" },
    olive: { shirt: "#687044" },
    gold: { shirt: "#d6a745" },
  };
  if (playerActor && playerActor.setPalette)
    playerActor.setPalette(palettes[name] || 0);
}

// Combat uses lightweight distance/cone tests plus wall visibility. Mobile aim assist selects
// a visible target in front of Wisdom. Knockdowns are animated, not a physics ragdoll.
function lineClear(a, b) {
  const d = distance(a, b),
    steps = Math.max(1, Math.ceil(d / 3));
  for (let i = 1; i < steps; i++) {
    const x = a.x + ((b.x - a.x) * i) / steps,
      z = a.z + ((b.z - a.z) * i) / steps,
      key = Math.floor(x / 128) + "," + Math.floor(z / 128),
      boxes = world.colliders.get(key) || [];
    if (
      boxes.some(
        (c) => Math.abs(x - c.x) < c.w / 2 && Math.abs(z - c.z) < c.d / 2,
      )
    )
      return false;
  }
  return true;
}
// Optional bat appearance uses the existing melee rules and save data.
let batLook = false;
function equip(key) {
  const selectedBat=key==="bat";
  if(selectedBat)key="fists";
  if (state.weapons.indexOf(key) < 0) {
    toast("Buy or unlock the " + weaponData[key].title + " first.");
    return;
  }
  batLook=selectedBat;
  player.weapon = key;
  player.reload = 0;
  if (playerActor) playerWeapon = playerActor.setWeapon(batLook?"bat":key);
  audio.play("select");
  updateHUD();
}
function weaponMenu() {
  showPanel(
    "Weapon wheel",
    '<p>Select a direction, tap a weapon, or use keys 1–4. Equipment is sold at Mwamba Outfitters and unlocked through the story.</p><div class="weapon-grid" aria-label="Weapon wheel"><div class="weapon-center"><small>EQUIPPED</small><strong>' +
      (batLook?"Bat":weaponData[player.weapon].title) +
      "</strong></div>" +
      Object.keys(weaponData)
        .map((key) => {
          const w = weaponData[key],
            owned = state.weapons.indexOf(key) >= 0,
            a = state.ammo[key];
          return (
            '<button class="weapon-card ' +
            (!batLook && player.weapon === key ? "selected" : "") +
            '" data-weapon="' +
            key +
            '" ' +
            (!owned ? "disabled" : "") +
            "><strong>" +
            w.title +
            "</strong><span>" +
            (owned
              ? key === "fists"
                ? "Punch / kick"
                : a.loaded + " loaded · " + a.reserve + " reserve"
              : "Locked · " + cash(w.cost)) +
            "</span><small>" +
            { fists: "1 / B", pistol: "2", shotgun: "3", rifle: "4" }[key] +
            "</small></button>"
          );
        })
        .join("") +
      '</div><button data-weapon="bat" class="weapon-card">Baseball bat · melee appearance</button>',
    "weapons",
  );
  $("menu-body")
    .querySelectorAll("[data-weapon]")
    .forEach(
      (b) =>
        (b.onclick = () => {
          equip(b.dataset.weapon);
          closeMenu();
        }),
    );
}
function reload() {
  if (
    player.weapon === "fists" ||
    player.reload > 0 ||
    player.car ||
    player.action > 0.5
  )
    return;
  const w = weaponData[player.weapon],
    ammo = state.ammo[player.weapon];
  if (ammo.loaded === w.mag) {
    toast("Magazine is full.");
    return;
  }
  if (ammo.reserve === 0) {
    toast("Out of reserve ammunition. Visit Mwamba Outfitters.");
    return;
  }
  player.reload = w.reload;
  action("Reload", w.reload);
  audio.play("reload");
}
function attack(forceMelee, kick) {
  if (
    player.cooldown > 0 ||
    player.reload > 0 ||
    player.car ||
    vehicleTransition > 0
  )
    return;
  const melee = forceMelee || player.weapon === "fists",
    w = melee ? weaponData.fists : weaponData[player.weapon];
  if (!melee) {
    const ammo = state.ammo[player.weapon];
    if (!ammo.loaded) {
      reload();
      if (!ammo.reserve)
        toast("No ammunition. Switch to fists or find the weapon dealer.");
      return;
    }
    ammo.loaded--;
  }
  player.cooldown = kick ? 0.7 : w.cooldown;
  action(
    melee ? (kick ? "Kick" : "Punch") : "Shoot",
    melee ? (kick ? 0.65 : 0.4) : 0.23,
  );
  audio.play(melee ? "punch" : player.weapon);
  if (!melee) addCrime("shooting");
  const forward = { x: Math.sin(player.heading), z: Math.cos(player.heading) },
    targets = population.people
      .filter(
        (p) =>
          p.active &&
          p.alive &&
          distance(player, p) < w.range &&
          lineClear(player, p),
      )
      .map((p) => {
        const d = Math.max(0.1, distance(player, p)),
          dot =
            ((p.x - player.x) * forward.x + (p.z - player.z) * forward.z) / d;
        return {
          p,
          d,
          dot,
          priority: p.role === "gang" || p.role === "police" ? 1 : 0,
        };
      })
      .filter(
        (t) =>
          t.dot >
          (melee ? -0.1 : input.aim ? (input.touch ? 0.65 : 0.8) : 0.91),
      )
      .sort((a, b) => (b.priority - a.priority) * 5 + a.d - b.d);
  const target = targets[0];
  if (target) {
    const headshot = !melee && input.aim && target.dot > 0.96 && target.d < 26,
      damage = (kick ? 37 : w.damage) * (headshot ? 1.7 : 1);
    damagePerson(target.p, damage, headshot);
    if (!melee)
      fx.shot(
        {
          x: player.x + forward.x * 0.45,
          y: 1.25,
          z: player.z + forward.z * 0.45,
        },
        { x: target.p.x, y: headshot ? 1.68 : 1.2, z: target.p.z },
      );
    $("hitmarker").hidden = false;
    hitTimer = 0.16;
  } else if (!melee) {
    fx.shot(
      { x: player.x, y: 1.25, z: player.z },
      { x: player.x + forward.x * 45, y: 1.2, z: player.z + forward.z * 45 },
    );
    const car = traffic.cars.find(
      (c) =>
        distance(player, c) < w.range &&
        Math.abs(
          turn(player.heading, Math.atan2(c.x - player.x, c.z - player.z)),
        ) < 0.12,
    );
    if (car) {
      car.hp = Math.max(0, car.hp - w.damage * 0.55);
      audio.play("glass");
    }
  }
  if (!melee) population.scare(player.x, player.z);
  updateHUD();
}
function damagePerson(p, amount, headshot) {
  if (!p.alive) return;
  p.hp -= amount;
  fx.blood(p.x, p.z, state.settings.extraGraphic);
  audio.play("hit");
  if (p.role === "police") addCrime("officer");
  else if (p.role !== "gang") addCrime("assault");
  population.scare(p.x, p.z);
  if (p.hp <= 0) {
    p.hp = 0;
    p.alive = false;
    population.action(p, "Death", 3);
    if (p.role !== "gang") addCrime("killing");
    if (headshot) toast("Headshot");
  } else
    population.action(
      p,
      amount > 34 ? "Knockdown" : "Hit",
      amount > 34 ? 1.2 : 0.42,
    );
}
function hurt(amount, source) {
  if (player.invulnerable > 0 || wasted || paused) return;
  player.hp = Math.max(0, player.hp - amount);
  player.invulnerable = 0.45;
  if (!player.car) action("Hit", 0.32);
  fx.blood(player.x, player.z, state.settings.extraGraphic);
  audio.play("hit");
  if (player.hp <= 0)
    fail("WASTED", source || "Your injuries were too serious.");
}
function addCrime(kind, minimum) {
  const increase = crimeWeight[kind] || 1;
  if (minimum) wanted = Math.max(wanted, minimum);
  else if (kind === "shooting") {
    heat += 0.34;
    wanted = Math.max(1, Math.min(5, Math.ceil(heat)));
  } else {
    heat = Math.max(heat, wanted) + increase * 0.7;
    wanted = Math.min(5, Math.max(wanted, Math.ceil(heat)));
  }
  heat = Math.max(wanted, heat);
  search = 0;
  lastCrime = { x: player.x, z: player.z };
  policeSpawnTime = 0;
  traffic.setRoadblocks(wanted, player);
  if (kind !== "shooting")
    toast("Police alerted · " + wanted + " star" + (wanted === 1 ? "" : "s"));
}
function updateWanted(dt) {
  if (wanted <= 0) {
    arrestProgress = 0;
    population.people
      .filter((p) => p.role === "police")
      .forEach((p) => (p.active = false));
    traffic.setRoadblocks(0, player);
    return;
  }
  policeSpawnTime -= dt;
  if (policeSpawnTime <= 0) {
    population.spawnPolice(player, wanted);
    policeSpawnTime = 12;
    const lines = Array.isArray(POLICE_LINES)
      ? POLICE_LINES
      : POLICE_LINES.chase || [
          "Units responding. Keep civilians clear of the road.",
        ];
    if (!captionBusy)
      subtitle(
        "Police radio",
        lines[Math.floor(Math.random() * lines.length)],
        false,
      );
  }
  const cops = population.people.filter(
      (p) => p.active && p.alive && p.role === "police",
    ),
    seen = cops.some((p) => distance(player, p) < 45 && lineClear(player, p));
  const outside = distance(player, lastCrime) > 85,
    hidden = !seen && cops.every((p) => distance(player, p) > 18);
  if ((outside || hidden) && !seen) {
    search += dt;
    if (search > 8) {
      wanted--;
      heat = wanted;
      search = 0;
      if (!wanted) {
        toast("Search ended. You lost the police.");
        save(true);
      }
    }
  } else search = Math.max(0, search - dt * 0.4);
  arrestProgress = Math.max(0, arrestProgress - dt * 0.35);
  $("wanted").classList.toggle("searching", search > 1);
}
function busted() {
  if (wasted) return;
  fail("BUSTED", "The police have taken you to Central Station.");
}
function fail(title, reason) {
  wasted = true;
  running = false;
  paused = false;
  input.reset();
  audio.play("fail");
  audio.hold();
  const fine =
    title === "BUSTED"
      ? Math.min(state.cash, 100 + wanted * 65)
      : Math.min(state.cash, 100);
  state.cash -= fine;
  if (title === "BUSTED") {
    state.weapons = ["fists"];
    player.weapon = "fists";
    batLook=false; playerActor.setWeapon("fists");
  }
  if (mission)
    endMission(
      false,
      "Job failed after " +
        title.toLowerCase() +
        ". You can retry it from the log.",
    );
  $("menu").hidden = true;
  menuMode = "";
  $("failure").hidden = false;
  $("failure-title").textContent = title;
  $("failure-tag").textContent =
    title === "BUSTED" ? "CENTRAL POLICE STATION" : "CITY GENERAL HOSPITAL";
  $("failure-text").textContent =
    reason +
    " " +
    (title === "BUSTED" ? "Fine: " : "Treatment: ") +
    cash(fine) +
    ". " +
    (title === "BUSTED"
      ? "Carried weapons were impounded."
      : "Your equipment is safe.") +
    " Your completed jobs remain saved.";
  $("failure")
    .querySelector(".menu-panel")
    .classList.toggle("busted", title === "BUSTED");
  $("respawn").textContent =
    title === "BUSTED" ? "Leave the station" : "Leave the hospital";
  $("respawn").dataset.type = title;
  if (!player.car) action(title === "BUSTED" ? "Knockdown" : "Death", 3);
  save(true);
}
function respawn() {
  const place = PLACES.find(
    (p) =>
      p.id ===
      ($("respawn").dataset.type === "BUSTED"
        ? "central-police"
        : "woodlands-hospital"),
  );
  if (player.car) {
    player.car.speed = 0;
    player.car.parked = true;
    player.car = null;
  }
  player.x = place.x;
  player.z = place.z;
  player.y = 0;
  player.vy = 0;
  player.hp = 100;
  player.stamina = 100;
  player.invulnerable = 5;
  player.action = 0;
  player.cooldown = 0;
  wanted = heat = search = arrestProgress = 0;
  wasted = false;
  running = true;
  $("failure").hidden = true;
  document.body.classList.remove("driving");
  document.body.dataset.state = "play";
  population.distribute(player, true);
  population.deactivateMission();
  world.update(player.x, player.z);
  cameraInitialized = false;
  save(true);
}
function jump() {
  if (player.car || player.y > 0 || player.action > 0.4) return;
  player.vy = 5.8;
  player.y = 0.015;
  action("Jump", 0.27);
  audio.play("jump");
}
function vehicle() {
  if (vehicleTransition > 0) return;
  if (player.car) {
    if (Math.abs(player.car.speed) > 9) {
      toast("Slow down before leaving the car.");
      return;
    }
    const car = player.car;
    car.speed = 0;
    player.x = car.x - Math.cos(car.heading) * 2;
    player.z = car.z + Math.sin(car.heading) * 2;
    player.heading = car.heading;
    player.car = null;
    player.y = 0;
    document.body.classList.remove("driving");
    action("ExitVehicle", 0.7);
    vehicleTransition = 0.6;
    audio.play("door");
    return;
  }
  const car = traffic.nearest(player.x, player.z, 5.8);
  if (!car) {
    toast("Move closer to a parked or stopped car.");
    return;
  }
  if (Math.abs(car.speed) > 5) {
    toast("Wait for the vehicle to slow or stop.");
    return;
  }
  enteringCar = car;
  car.speed = 0;
  vehicleTransition = 0.65;
  action("EnterVehicle", 0.65);
  audio.play("door");
  if (!car.owned && !car.stolen) {
    addCrime("theft");
    car.stolen = true;
    if (car.driver) {
      const p = population.people.find(
        (v) => v.role === "pedestrian" && v.alive,
      );
      if (p) {
        p.x = car.x - 2;
        p.z = car.z;
        p.active = true;
        p.flee = 12;
        p.fleeFrom = { x: car.x, z: car.z };
        population.action(p, "ExitVehicle", 0.6);
        subtitle(p.name, "Hey! That is my car! Someone call the police!", true);
      }
    }
  }
  car.driver = false;
  car.parked = true;
}
function finishVehicleEntry() {
  if (!enteringCar) return;
  player.car = enteringCar;
  enteringCar = null;
  player.x = player.car.x;
  player.z = player.car.z;
  player.heading = player.car.heading;
  player.action = 0;
  document.body.classList.add("driving");
  toast("Drive with WASD / stick and GAS. F / CAR exits. H sounds the horn.");
}

// Map projections use the same world data as streets, objectives and interaction markers.
let fullProjection = null,
  objectiveMarker = null;
function mapMenu() {
  showPanel(
    "Lusaka & the road beyond",
    '<canvas id="cityMap" width="1100" height="650" aria-label="Map; tap to place a waypoint"></canvas><div id="mapLegend">GOLD · shops / services　ORANGE · objective　BLUE · your waypoint　WHITE · you　N ↑</div><p class="menu-note">Tap the map to set a waypoint. Fast travel becomes available after visiting a district and is disabled while wanted or on a job.</p><div class="chips" id="travelChoices"></div>',
    "map",
  );
  tabs("map");
  $("travelChoices").innerHTML = DISTRICTS.map(
    (d) =>
      '<button class="chip" data-travel="' +
      d.id +
      '" ' +
      (!visited.has(d.id) ? "disabled" : "") +
      ">" +
      escapeHTML(d.name) +
      (visited.has(d.id) ? "" : " · unvisited") +
      "</button>",
  ).join("");
  $("travelChoices")
    .querySelectorAll("button")
    .forEach((b) => (b.onclick = () => fastTravel(b.dataset.travel)));
  $("cityMap").addEventListener("pointerdown", (e) => {
    const rect = e.currentTarget.getBoundingClientRect(),
      p = fullProjection;
    if (!p) return;
    const cx = ((e.clientX - rect.left) / rect.width) * p.w,
      cy = ((e.clientY - rect.top) / rect.height) * p.h;
    waypoint = {
      x: (cx - p.ox) / p.scale,
      z: (cy - p.oz) / p.scale,
      name: "Personal waypoint",
    };
    toast("Waypoint set.");
    drawFullMap();
  });
  drawFullMap();
}
function fastTravel(id) {
  if (wanted) {
    $("feedback").textContent = "Lose the police search before travelling.";
    return;
  }
  if (mission) {
    $("feedback").textContent =
      "Finish or put aside the current job before fast travel.";
    return;
  }
  if (!visited.has(id)) {
    return;
  }
  const place = PLACES.find((p) => p.district === id),
    d = DISTRICTS.find((v) => v.id === id);
  if (player.car) {
    player.car.speed = 0;
    player.car = null;
    document.body.classList.remove("driving");
  }
  player.x = place ? place.x : d.x;
  player.z = place ? place.z : d.z;
  player.y = 0;
  player.vy = 0;
  player.action = 0;
  player.invulnerable = 3;
  world.update(player.x, player.z);
  population.distribute(player, true);
  cameraInitialized = false;
  closeMenu();
  save(true);
  toast("Arrived in " + d.name + ".");
}
function mapDraw(canvas, full) {
  const ctx = canvas.getContext("2d"),
    w = canvas.width,
    h = canvas.height;
  ctx.fillStyle = "#21392e";
  ctx.fillRect(0, 0, w, h);
  let scale, ox, oz;
  if (full) {
    const minX = -415,
      maxX = 1115,
      minZ = -665,
      maxZ = 1250;
    scale = Math.min((w - 35) / (maxX - minX), (h - 35) / (maxZ - minZ));
    ox = (w - (maxX - minX) * scale) / 2 - minX * scale;
    oz = (h - (maxZ - minZ) * scale) / 2 - minZ * scale;
    fullProjection = { w, h, scale, ox, oz };
  } else {
    scale = w / 190;
    ox = w / 2 - player.x * scale;
    oz = h / 2 - player.z * scale;
  }
  const point = (x, z) => ({ x: ox + x * scale, y: oz + z * scale });
  ctx.save();
  DISTRICTS.forEach((d) => {
    const p = point(d.x, d.z);
    ctx.fillStyle =
      d.kind === "market"
        ? "#5e6842"
        : d.kind === "industrial"
          ? "#4d5649"
          : "#34503b";
    ctx.beginPath();
    ctx.arc(p.x, p.y, (d.r || 85) * scale, 0, Math.PI * 2);
    ctx.fill();
  });
  ROADS.forEach((r) => {
    const a = point(r.x1, r.z1),
      b = point(r.x2, r.z2);
    ctx.strokeStyle = "#88927b";
    ctx.lineWidth = Math.max(full ? 1.8 : 4, (r.width || 18) * scale * 0.72);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
    ctx.strokeStyle = "#c8c6a3";
    ctx.lineWidth = full ? 0.55 : 0.85;
    ctx.stroke();
  });
  if (waypoint) {
    const p = point(waypoint.x, waypoint.z),
      a = point(player.x, player.z);
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = "#78b8d9";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#8bd3ed";
    ctx.beginPath();
    ctx.arc(p.x, p.y, 5, 0, 7);
    ctx.fill();
  }
  PLACES.forEach((place) => {
    const p = point(place.x, place.z);
    if (p.x < 0 || p.y < 0 || p.x > w || p.y > h) return;
    ctx.fillStyle =
      place.type === "police"
        ? "#83a7ca"
        : place.type === "hospital"
          ? "#da8b74"
          : "#ddbc7d";
    ctx.fillRect(p.x - 2, p.y - 2, 4, 4);
  });
  if (mission) {
    const place = PLACES.find((p) => p.id === mission.steps[missionStep].place);
    if (place) {
      const p = point(place.x, place.z);
      ctx.strokeStyle = "#ffb54f";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 7, 0, 7);
      ctx.stroke();
    }
  }
  const miniFont = full
    ? 12
    : Math.max(18, Math.round((w / Math.max(100, canvas.clientWidth)) * 8));
  ctx.textAlign = "center";
  ctx.font = "bold " + miniFont + "px Arial";
  DISTRICTS.forEach((d) => {
    const p = point(d.x, d.z);
    if (p.x > -40 && p.x < w + 40 && p.y > -20 && p.y < h + 20) {
      ctx.fillStyle = "#0d241b";
      const labelY = full ? p.y - 20 : p.y - miniFont - 11;
      ctx.fillRect(
        p.x - ctx.measureText(d.name).width / 2 - 3,
        labelY,
        ctx.measureText(d.name).width + 6,
        miniFont + 5,
      );
      ctx.fillStyle = "#e4dfc5";
      ctx.fillText(d.name, p.x, labelY + miniFont);
    }
  });
  if (!full) {
    const road = nearestRoad(player.x, player.z),
      p = point(road.point.x, road.point.z);
    ctx.fillStyle = "#e5d8b3";
    ctx.font = Math.max(17, miniFont - 2) + "px Arial";
    ctx.fillText(
      road.road.name.split(" / ")[0],
      clamp(p.x, 85, w - 85),
      clamp(p.y + 28, 20, h - 20),
    );
  }
  if (wanted && full) {
    const p = point(lastCrime.x, lastCrime.z);
    ctx.strokeStyle = "#cd765b";
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.arc(p.x, p.y, 85 * scale, 0, 7);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  if (!full && wanted) {
    population.people
      .filter((p) => p.role === "police" && p.active && p.alive)
      .forEach((c) => {
        const p = point(c.x, c.z);
        ctx.fillStyle = "#d68873";
        ctx.fillRect(p.x - 2, p.y - 2, 4, 4);
      });
  }
  const p = point(player.x, player.z);
  ctx.translate(p.x, p.y);
  ctx.rotate(-player.heading);
  ctx.fillStyle = "#faf2d9";
  ctx.strokeStyle = "#17362a";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.lineTo(-5, -5);
  ctx.lineTo(0, -2);
  ctx.lineTo(5, -5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = "#f1dfb6";
  ctx.textAlign = "right";
  ctx.font = "bold 12px Arial";
  ctx.fillText("N ↑", w - 10, 17);
}
function drawFullMap() {
  const canvas = $("cityMap");
  if (!canvas) return;
  const b = canvas.getBoundingClientRect();
  canvas.width = Math.max(600, Math.round(b.width * 1.4));
  canvas.height = Math.max(300, Math.round(b.height * 1.4));
  mapDraw(canvas, true);
}
function markerUpdate() {
  if (!objectiveMarker) {
    objectiveMarker = new THREE.Group();
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.5, 0.08, 5, 28),
      new THREE.MeshBasicMaterial({ color: 0xf5c271 }),
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.15;
    objectiveMarker.add(ring);
    const arrow = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.48),
      new THREE.MeshBasicMaterial({ color: 0xffc377 }),
    );
    arrow.position.y = 3.8;
    objectiveMarker.add(arrow);
    scene.add(objectiveMarker);
  }
  const place = mission
    ? PLACES.find((p) => p.id === mission.steps[missionStep].place)
    : waypoint;
  objectiveMarker.visible = !!place;
  if (place) {
    objectiveMarker.position.set(place.x, 0, place.z);
    objectiveMarker.children[1].rotation.y = time;
    objectiveMarker.children[1].position.y = 3.8 + Math.sin(time * 2) * 0.25;
  }
}
function updateHUD() {
  if (!ready) return;
  $("cash").textContent = cash(state.cash);
  const district = world.districtAt(player.x, player.z);
  $("area").textContent = district.name;
  $("wanted").textContent = "★".repeat(wanted) + "☆".repeat(5 - wanted);
  $("wanted").classList.toggle("active", wanted > 0);
  $("healthText").textContent = Math.round(player.hp);
  $("healthMeter").style.transform = "scaleX(" + player.hp / 100 + ")";
  $("meter").style.transform = "scaleX(" + player.stamina / 100 + ")";
  $("mode").textContent = player.car
    ? "BEHIND THE WHEEL"
    : input.aim
      ? "AIMING"
      : "ON FOOT";
  $("weaponReadout").textContent = player.car
    ? player.car.design.toUpperCase()
    : batLook ? "BAT" : weaponData[player.weapon].title.toUpperCase();
  const ammo = state.ammo[player.weapon];
  $("ammoReadout").textContent = player.car
    ? Math.round(Math.abs(player.car.speed) * 3.6) + " km/h"
    : player.reload > 0
      ? "RELOADING…"
      : player.weapon === "fists"
        ? (batLook ? "B · Swing / K · Kick" : "B · Punch / K · Kick")
        : ammo.loaded + " / " + ammo.reserve;
  $("vehicleReadout").textContent = player.car
    ? "Fuel " +
      Math.round(player.car.fuel) +
      "% · Body " +
      Math.round(player.car.hp) +
      "%"
    : "";
  $("crosshair").hidden =
    player.weapon === "fists" || !!player.car || !running || paused;
  if (mission) {
    const step = mission.steps[missionStep],
      place = PLACES.find((p) => p.id === step.place);
    $("missionNo").textContent = mission.side
      ? "SIDE JOB"
      : "COPPER ROADS / CHAPTER " + mission.chapter;
    $("missionTitle").textContent = mission.title;
    $("missionText").textContent = step.text;
    const remaining = mission.failureTime
      ? Math.max(0, mission.failureTime - missionElapsed)
      : null;
    $("missionProgress").textContent =
      missionStep +
      1 +
      " / " +
      mission.steps.length +
      (place ? " · " + Math.round(distance(player, place)) + " m" : "") +
      (step.type === "fight" && missionSpawned
        ? " · " +
          missionOpponents.filter((p) => !p.alive).length +
          "/" +
          missionOpponents.length +
          " stopped"
        : "") +
      (remaining !== null
        ? " · " +
          Math.floor(remaining / 60) +
          ":" +
          String(Math.floor(remaining % 60)).padStart(2, "0")
        : "");
  } else {
    $("missionNo").textContent = "REPUTATION " + state.rep + " / FREE ROAM";
    $("missionTitle").textContent = completed.size
      ? "Your next move"
      : "A new beginning";
    $("missionText").textContent = waypoint
      ? "Follow your waypoint, or explore a nearby shop."
      : "Open the mission log for work. Explore the city and its towns.";
    $("missionProgress").textContent = waypoint
      ? Math.round(distance(player, waypoint)) + " m to " + waypoint.name
      : visited.size + " / " + DISTRICTS.length + " districts visited";
  }
  let prompt = "";
  if (mission) {
    const step = mission.steps[missionStep],
      place = PLACES.find((p) => p.id === step.place);
    if (
      place &&
      distance(player, place) < 9 &&
      ["fight", "escape"].indexOf(step.type) < 0
    )
      prompt = "Complete objective · " + place.name;
  }
  const place = nearestPlace(player.car ? 9 : 6.5);
  if (!prompt && place)
    prompt =
      place.name +
      " · " +
      (place.type === "mission" ? "Talk / missions" : "Interact");
  const car = traffic.nearest(player.x, player.z, 5.8);
  if (!prompt && car && !player.car)
    prompt =
      "F / CAR · " + (car.owned ? "Enter your" : "Take the") + " " + car.type;
  if (!prompt && player.car) prompt = "F / CAR · Leave vehicle";
  if (!prompt) {
    const person = population.people.find(
      (p) =>
        p.active &&
        p.alive &&
        p.role === "pedestrian" &&
        distance(player, p) < 3,
    );
    if (person) prompt = "Talk to " + person.name;
  }
  $("prompt").hidden = !prompt;
  $("prompt-label").textContent = prompt;
  mapDraw($("minimap"), false);
  if (district.id !== "highway" && !visited.has(district.id)) {
    visited.add(district.id);
    if (running)
      toast("Discovered " + district.name + " · fast travel available.");
    save(true);
  }
  if (district.id !== lastArea) {
    lastArea = district.id;
    population.distribute(player, false);
  }
}
function updatePlayer(dt) {
  player.cooldown = Math.max(0, player.cooldown - dt);
  player.action = Math.max(0, player.action - dt);
  player.invulnerable = Math.max(0, player.invulnerable - dt);
  if (vehicleTransition > 0) {
    vehicleTransition -= dt;
    if (vehicleTransition <= 0) finishVehicleEntry();
  }
  if (player.reload > 0) {
    player.reload -= dt;
    if (player.reload <= 0) {
      const w = weaponData[player.weapon],
        a = state.ammo[player.weapon],
        n = Math.min(w.mag - a.loaded, a.reserve);
      a.loaded += n;
      a.reserve -= n;
      toast("Reloaded.");
    }
  }
  if (player.car) {
    const car = player.car,
      impact = traffic.drive(car, dt, input, world);
    if (impact > 4) {
      audio.play("hit");
      hurt(Math.max(2, impact * 0.2), "A severe collision.");
    }
    player.x = car.x;
    player.z = car.z;
    player.heading = car.heading;
    player.speed = Math.abs(car.speed);
    playerActor.root.position.set(
      car.x - Math.cos(car.heading) * 0.35,
      -0.33,
      car.z + Math.sin(car.heading) * 0.35,
    );
    playerActor.root.rotation.y = car.heading;
    playerActor.play("SitInCar");
    playerActor.update(dt, 0);
    playerWeapon.visible = false;
    traffic.cars.forEach((other) => {
      if (
        other === car ||
        !other.active ||
        car.damageCooldown > 0 ||
        distance(car, other) > 2.8
      )
        return;
      const impactSpeed = Math.abs(car.speed - other.speed);
      if (impactSpeed > 3) {
        car.hp = Math.max(0, car.hp - impactSpeed * 0.5);
        other.hp = Math.max(0, other.hp - impactSpeed * 0.5);
        car.speed *= -0.15;
        car.damageCooldown = 0.6;
        other.speed = 0;
        other.stop = 1.5;
        audio.play("hit");
      }
    });
    if (Math.abs(car.speed) > 6)
      population.people.forEach((p) => {
        if (p.active && p.alive && distance(car, p) < 1.6) {
          damagePerson(p, Math.abs(car.speed) * 3.5, false);
          car.speed *= 0.65;
        }
      });
    if (car.hp <= 0) {
      player.car = null;
      document.body.classList.remove("driving");
      player.x = car.x + 3;
      player.hp = Math.max(1, player.hp - 25);
      action("Knockdown", 1.2);
      toast("Vehicle disabled. Find a mechanic or another car.");
      if (
        mission &&
        ["drive", "race"].indexOf(mission.steps[missionStep].type) >= 0
      )
        endMission(
          false,
          "Your vehicle was destroyed. Retry the job from the mission log.",
        );
    }
    if (!input.cameraPointer)
      cameraYaw +=
        turn(cameraYaw, car.heading + Math.PI) * Math.min(1, dt * 1.7);
  } else {
    const m = input.movement(),
      magnitude = Math.min(1, Math.hypot(m.x, m.z)),
      sprint = input.isSprint() && player.stamina > 3 && !input.aim;
    let speed =
      (sprint
        ? 6.5
        : input.keys.ControlLeft || (input.touch && magnitude > 0.85)
          ? 3.7
          : 2.15) * magnitude;
    if (input.aim) speed = Math.min(1.4, speed);
    if (player.action > 0.2 || vehicleTransition > 0) speed = 0;
    const moveLength = Math.max(1, Math.hypot(m.x, m.z)),
      dx =
        ((m.x * Math.cos(cameraYaw) + m.z * Math.sin(cameraYaw)) / moveLength) *
        speed *
        dt,
      dz =
        ((-m.x * Math.sin(cameraYaw) + m.z * Math.cos(cameraYaw)) /
          moveLength) *
        speed *
        dt,
      oldX = player.x,
      oldZ = player.z;
    world.move(player, dx, dz, 0.35);
    player.speed =
      Math.hypot(player.x - oldX, player.z - oldZ) / Math.max(0.001, dt);
    if (input.aim)
      player.heading +=
        turn(player.heading, cameraYaw + Math.PI) * Math.min(1, dt * 11);
    else if (speed > 0.05)
      player.heading +=
        turn(player.heading, Math.atan2(dx, dz)) * Math.min(1, dt * 10);
    if (sprint && speed > 0)
      player.stamina = Math.max(0, player.stamina - dt * 11);
    else player.stamina = Math.min(100, player.stamina + dt * 13);
    if (player.y > 0 || player.vy > 0) {
      player.vy -= 17 * dt;
      player.y += player.vy * dt;
      if (player.y <= 0) {
        player.y = 0;
        player.vy = 0;
        action("Land", 0.24);
        audio.play("land");
      } else if (player.vy < 0 && player.action === 0)
        playerActor.play("Fall", true);
    }
    if (player.action === 0 && player.y === 0)
      playerActor.play(
        input.aim
          ? "Aim"
          : player.speed > 5
            ? "Sprint"
            : player.speed > 2.8
              ? "Run"
              : player.speed > 0.08
                ? "Walk"
                : "Idle",
      );
    playerActor.root.position.set(player.x, player.y, player.z);
    playerActor.root.rotation.y = player.heading;
    playerActor.update(dt, player.speed);
    playerWeapon.visible = batLook ? (player.action===0 || player.actionName==="Punch") :
      (player.weapon !== "fists" &&
        ["Punch", "Kick", "Knockdown"].indexOf(player.actionName) < 0) ||
      (player.weapon !== "fists" && player.action === 0);
    if (player.speed > 0.2 && player.y === 0) {
      audio.lastStep += player.speed * dt;
      if (audio.lastStep > 1.15) {
        audio.lastStep = 0;
        const road = nearestRoad(player.x, player.z);
        audio.play(
          "step",
          road.distance < (road.road.width || 18) / 2 ? "road" : "dirt",
        );
      }
    }
  }
  if (input.fire && player.weapon === "rifle" && player.cooldown === 0)
    attack(false);
  cameraYaw -= input.look.x;
  cameraPitch = clamp(cameraPitch + input.look.y, -0.1, 0.7);
  input.look.x = input.look.y = 0;
}
function updateCamera(dt) {
  const radius = player.car ? (cameraFar ? 14 : 9.5) : cameraFar ? 10.5 : 6.4,
    target = new THREE.Vector3(
      player.x + Math.sin(cameraYaw) * radius,
      player.y + (player.car ? 5.5 : 3.7) + cameraPitch * 5,
      player.z + Math.cos(cameraYaw) * radius,
    ),
    focus = new THREE.Vector3(player.x, player.y + 1.25, player.z);
  if (!cameraInitialized) {
    camera.position.copy(target);
    cameraInitialized = true;
  } else camera.position.lerp(target, 1 - Math.exp(-dt * 9));
  camera.lookAt(focus);
  const sun = scene.userData.sun;
  sun.position.set(player.x - 55, 90, player.z + 45);
  sun.target.position.set(player.x, 0, player.z);
}
let frameCount = 0,
  frameDuration = 1 / 30;
function loop() {
  requestAnimationFrame(loop);
  const rawDelta = clock.getDelta();
  frameCount++;
  frameDuration = frameDuration * 0.92 + rawDelta * 0.08;
  const dt = Math.min(0.05, rawDelta);
  time += dt;
  if (!running && !wasted) {
    const t = time * 0.025;
    camera.position.set(19 + Math.sin(t) * 6, 8, 35 + Math.cos(t) * 4);
    camera.lookAt(0, 2, 0);
    world.update(0, 0);
    population.update(
      dt,
      { x: 9, z: 20 },
      {
        wanted: 0,
        driving: false,
        playerSpeed: 0,
        policeShot() {},
        enemyAttack() {},
        arrest() {},
      },
    );
    traffic.update(dt, player, 0, null);
    playerActor.root.position.set(9, 0, 20);
    playerActor.play("Idle");
    playerActor.update(dt, 0);
  } else if (running && !paused && !wasted) {
    updatePlayer(dt);
    traffic.update(dt, player, wanted, player.car);
    population.update(dt, player, {
      wanted,
      driving: !!player.car,
      playerSpeed: player.speed,
      policeShot: (p) => {
        if (lineClear(p, player)) {
          fx.shot(
            { x: p.x, y: 1.3, z: p.z },
            { x: player.x, y: 1.2, z: player.z },
          );
          audio.play("pistol");
          hurt(6 + wanted * 1.5, "Police gunfire.");
        }
      },
      enemyAttack: (p) => {
        if (p.armed) {
          if (lineClear(p, player)) {
            fx.shot(
              { x: p.x, y: 1.3, z: p.z },
              { x: player.x, y: 1.2, z: player.z },
            );
            audio.play("pistol");
            hurt(11, "A Brass Circle attack.");
          }
        } else hurt(10, "A street fight.");
      },
      arrest: (elapsed) => {
        arrestProgress += elapsed * 1.35;
        if (arrestProgress > 2.6) busted();
      },
    });
    updateWanted(dt);
    updateMission(dt);
    world.update(player.x, player.z);
    fx.update(dt, state.settings.extraGraphic);
    markerUpdate();
    updateCamera(dt);
    audio.continuous(
      player.car ? player.car.speed : null,
      wanted || (player.car && player.car.siren ? 2 : 0),
      dt,
      world.districtAt(player.x, player.z).kind,
    );
    hudTimer += dt;
    lastSave += dt;
    if (hudTimer > 0.14) {
      hudTimer = 0;
      updateHUD();
    }
    if (lastSave > 15) {
      lastSave = 0;
      save(true);
    }
    const daylight = 0.98 + Math.sin(time / 300) * 0.04;
    scene.userData.sun.intensity = 2.4 * daylight;
  } else if (wasted) {
    playerActor.update(dt, 0);
    fx.update(dt, state.settings.extraGraphic);
  } else audio.hold();
  if (toastTimer > 0) {
    toastTimer -= dt;
    if (toastTimer <= 0) $("toast").classList.remove("show");
  }
  if (subtitleTimer > 0 && !captionBusy) {
    subtitleTimer -= dt;
    if (subtitleTimer <= 0) $("subtitle").hidden = true;
  }
  if (hitTimer > 0) {
    hitTimer -= dt;
    if (hitTimer <= 0) $("hitmarker").hidden = true;
  }
  renderer.render(scene, camera);
}

/* Query-gated fixtures make automation reproducible. All actions and mission completions in
   the shipped game still go through the exact same controls, AI and state machines. */
function installTestAPI() {
  window.__LHTest = {
    state: () => ({
      ready,
      running,
      paused,
      menu: menuMode,
      waypoint,
      wasted,
      player: {
        x: player.x,
        z: player.z,
        y: player.y,
        hp: player.hp,
        heading: player.heading,
        cooldown: player.cooldown,
        reload: player.reload,
        action: player.action,
        stamina: player.stamina,
        invulnerable: player.invulnerable,
        weapon: player.weapon,
        ammo: JSON.parse(JSON.stringify(state.ammo)),
        animation: playerActor.name,
        speed: player.speed,
        car: player.car ? player.car.id : null,
      },
      wanted,
      search,
      arrestProgress,
      cash: state.cash,
      bank: state.bank,
      rep: state.rep,
      mission: mission
        ? {
            id: mission.id,
            step: missionStep,
            elapsed: missionElapsed,
            spawned: missionSpawned,
            opponents: missionOpponents.map((p) => ({
              id: p.id,
              hp: p.hp,
              alive: p.alive,
            })),
          }
        : null,
      completed: Array.from(completed),
      settings: Object.assign({}, state.settings),
      visits: Array.from(visited),
      cars: traffic.cars.map((c) => ({
        id: c.id,
        x: c.x,
        z: c.z,
        heading: c.heading,
        hp: c.hp,
        fuel: c.fuel,
        speed: c.speed,
        type: c.type,
        design:c.design,
        modelReady:c.root.children.length>0,
        active: c.active,
        parked: c.parked,
        siren: c.siren,
      })),
      people: population.people
        .filter((p) => p.active)
        .map((p) => ({
          id: p.id,
          role: p.role,
          x: p.x,
          z: p.z,
          hp: p.hp,
          alive: p.alive,
          animation: p.actor.name,
        })),
      scene: {
        frameCount,
        softwareMeasuredFps:
          Math.round(10 / Math.max(0.001, frameDuration)) / 10,
        drawCalls: renderer.info.render.calls,
        triangles: renderer.info.render.triangles,
        pixelRatio: renderer.getPixelRatio(),
        chunks: world.chunks.size,
        activeChunks: Array.from(world.chunks.values()).filter((c) => c.active)
          .length,
        people: population.people.filter((p) => p.root.visible).length,
        skinned: population.people.filter(p=>p.actor.ready).length + 1,
      },
      blood: {
        particles: fx.particles.filter((p) => p.root.visible).length,
        decals: fx.decals.filter((p) => p.root.visible).length,
      },
      voiceAvailable: audio.available,
      save: JSON.parse(localStorage.getItem(SAVE_KEY) || "null"),
    }),
    teleport: (x, z) => {
      if (player.car) {
        player.car.x = x;
        player.car.z = z;
        player.car.speed = 0;
        traffic.sync(player.car);
      }
      player.x = x;
      player.z = z;
      player.y = 0;
      world.update(x, z);
      population.distribute(player, true);
      cameraInitialized = false;
      updateHUD();
    },
    setWanted: (n) => {
      wanted = heat = clamp(n, 0, 5);
      lastCrime = { x: player.x, z: player.z };
      policeSpawnTime = 0;
      search = 0;
      if (n > 0) population.spawnPolice(player, wanted);
      else
        population.people
          .filter((p) => p.role === "police")
          .forEach((p) => (p.active = false));
      traffic.setRoadblocks(wanted, player);
    },
    setPlayerHealth: (n) => {
      player.hp = n;
      player.invulnerable = 0;
    },
    setMoney: (n) => {
      state.cash = n;
      updateHUD();
    },
    setHeading: (n) => {
      player.heading = n;
      cameraYaw = n + Math.PI;
      cameraInitialized = false;
    },
    arrangeOpponent: (armed) => {
      const p = population.people.find((v) => v.role === "gang");
      p.active = true;
      p.mission = false;
      p.alive = true;
      p.hp = 100;
      p.x = player.x + Math.sin(player.heading) * 1.8;
      p.z = player.z + Math.cos(player.heading) * 1.8;
      p.action = 0;
      p.armed = !!armed;
      p.root.position.set(p.x, 0, p.z);
      return p.id;
    },
    arrangePolice: () => {
      const p = population.people.find((v) => v.role === "police");
      p.active = true;
      p.alive = true;
      p.hp = 100;
      p.x = player.x + 0.6;
      p.z = player.z + 0.8;
      p.armed = false;
      p.root.position.set(p.x, 0, p.z);
      return p.id;
    },
    grantWeapon: (key) => {
      if (state.weapons.indexOf(key) < 0) state.weapons.push(key);
      equip(key);
    },
    setAmmo: (key, loaded, reserve) => {
      state.ammo[key] = { loaded, reserve };
    },
    setCarFuel: (n) => {
      if (player.car) player.car.fuel = n;
    },
    places: () => PLACES,
    districts: () => DISTRICTS,
    missions: () => MISSIONS,
    save: () => save(true),
    action: handleAction,
    openMenu,
    closeMenu,
    startMission: (id) => {
      const m = MISSIONS.find((v) => v.id === id);
      if (m) startMission(m, completed.has(id));
    },
    dialogue: (id) => dialogue(id),
    advanceTime: (seconds) => {
      for (let i = 0; i < seconds * 20; i++) {
        updateWanted(0.05);
        if (mission) updateMission(0.05);
      }
    },
    modelClips: () => Object.keys(playerActor.clips),
  };
}
boot();
