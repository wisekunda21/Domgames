import * as THREE from "../../dom-after-dark/assets/three.module.js";
import { mobile, nearbyActor } from "./characters.js";
import { PLACES, AMBIENT_LINES } from "./world-data.js";
import { nearestRoad } from "./world.js";
const names = [
  "Chanda",
  "Tandi",
  "Musa",
  "Besa",
  "Sana",
  "Nelia",
  "Miso",
  "Kunda",
  "Chipo",
  "Ruth",
  "Lulu",
  "Sika",
];
const models = ["hustler-male","hustler-female","resident-f","worker","resident-clerk","resident-m","resident-work","resident-f2","vendor"];
const turn = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
export class Population {
  constructor(scene, world, onMessage) {
    this.scene = scene;
    this.world = world;
    this.onMessage = onMessage;
    this.people = [];
    this.ambientTime = 0;
    this.serial = 0;
    this.lastAnchor = { x: 9, z: 20 };
  }
  async load() {
    const jobs = [];
    for (let i = 0; i < (mobile ? 15 : 32); i++)
      jobs.push(this.add(models[i % models.length], "pedestrian"));
    for (let i = 0; i < 8; i++)
      jobs.push(this.add(i % 2 ? "vendor" : "hustler-female", "vendor"));
    for (let i = 0; i < 6; i++) jobs.push(this.add("officer", "police"));
    for (let i = 0; i < 8; i++) jobs.push(this.add("rival", "gang"));
    jobs.push(this.add("hustler-female", "companion"));
    await Promise.all(jobs);
    this.distribute({ x: 9, z: 20 }, true);
  }
  async add(model, role) {
    const serial = this.serial++;
    const actor = nearbyActor(model);
    const p = {
      id: "person-" + serial,
      actor,
      root: actor.root,
      role,
      name: names[serial % names.length],
      x: 0,
      z: 0,
      heading: 0,
      hp: 100,
      alive: true,
      active: role === "pedestrian",
      flee: 0,
      action: 0,
      actionName: "",
      cooldown: 0,
      target: null,
      mission: false,
      armed: false,
      speed: 0,
      talk: 0,
      walkPhase: Math.random() * 20,
      baseSpeed: 1.1 + Math.random() * 0.35,
      group: Math.floor(serial / 3),
    };
    actor.root.traverse((o) => {
      if (o.isMesh) o.castShadow = false;
    });
    actor.root.visible = false;
    this.scene.add(actor.root);
    this.people.push(p);
    return p;
  }
  roadside(player, index) {
    let x = player.x + (Math.random() - 0.5) * 210,
      z = player.z + (Math.random() - 0.5) * 210;
    const near = nearestRoad(x, z),
      r = near.road,
      dx = r.x2 - r.x1,
      dz = r.z2 - r.z1,
      length = Math.hypot(dx, dz),
      side = index % 2 ? 1 : -1;
    return {
      x: near.point.x + (dz / length) * ((r.width || 18) / 2 + 2.5) * side,
      z: near.point.z - (dx / length) * ((r.width || 18) / 2 + 2.5) * side,
      dx: dx / length,
      dz: dz / length,
    };
  }
  distribute(player, force) {
    this.people.forEach((p, index) => {
      if (p.role !== "pedestrian" || p.mission) return;
      if (force || Math.hypot(p.x - player.x, p.z - player.z) > 175) {
        const point = this.roadside(player, index),
          district = this.world.districtAt(player.x, player.z);
        if (district.kind === "market" && index % 4 === 0) {
          point.x = district.x + (Math.random() - 0.5) * 55;
          point.z = district.z + (Math.random() - 0.5) * 60;
        }
        p.x = point.x;
        p.z = point.z;
        p.heading = Math.atan2(point.dx, point.dz) + (index % 3 ? 0 : Math.PI);
        p.hp = 100;
        p.alive = true;
        p.active = true;
        p.flee = 0;
        p.target = {
          x: p.x + Math.sin(p.heading) * 30,
          z: p.z + Math.cos(p.heading) * 30,
        };
        p.root.position.set(p.x, 0, p.z);
      }
    });
    const nearby = PLACES.filter(
      (p) => Math.hypot(p.x - player.x, p.z - player.z) < 150,
    ).sort(
      (a, b) =>
        Math.hypot(a.x - player.x, a.z - player.z) -
        Math.hypot(b.x - player.x, b.z - player.z),
    );
    this.people
      .filter((p) => p.role === "vendor")
      .forEach((p, i) => {
        const place = nearby[i];
        p.active = !!place;
        if (place) {
          if (p.place !== place.id) {
            p.hp = 100;
            p.alive = true;
            p.flee = 0;
            p.action = 0;
          }
          p.place = place.id;
          p.name = place.npc;
          p.actor.change(place.npc === "Naledi Phiri" ? "naledi" :
            /bank|office/.test(place.type) ? "resident-clerk" : i%2 ? "vendor" : "hustler-female");
          p.x = place.x + 1.6;
          p.z = place.z + 1.6;
          p.heading = Math.PI;
          p.root.position.set(p.x, 0, p.z);
        }
      });
    this.lastAnchor = { x: player.x, z: player.z };
  }
  action(p, name, duration) {
    p.action = duration;
    p.actionName = name;
    p.actor.restart(name, true);
  }
  scare(x, z) {
    this.people.forEach((p) => {
      if (
        (p.role === "pedestrian" || p.role === "vendor") &&
        p.alive &&
        Math.hypot(x - p.x, z - p.z) < 35
      ) {
        p.flee = 10;
        p.fleeFrom = { x, z };
      }
    });
  }
  spawnOpponents(x, z, count, armed) {
    const gang = this.people.filter((p) => p.role === "gang");
    gang.forEach((p, i) => {
      p.active = i < count;
      p.mission = i < count;
      p.alive = true;
      p.hp = armed ? 110 : 85;
      p.armed = !!armed;
      p.actor.setWeapon(armed ? "rifle" : "fists");
      p.action = 0;
      p.cooldown = 1 + i * 0.25;
      p.x = x + Math.sin((i * Math.PI * 2) / count) * 7;
      p.z = z + Math.cos((i * Math.PI * 2) / count) * 7;
      p.root.position.set(p.x, 0, p.z);
    });
    return gang.filter((p) => p.active);
  }
  spawnPolice(player, stars) {
    const cops = this.people.filter((p) => p.role === "police");
    cops.forEach((p, i) => {
      if (i < Math.min(6, stars + 1)) {
        if (!p.active || Math.hypot(p.x - player.x, p.z - player.z) > 180) {
          const a = i * 2.3;
          p.x = player.x + Math.sin(a) * 32;
          p.z = player.z + Math.cos(a) * 32;
          p.root.position.set(p.x, 0, p.z);
          p.hp = 100;
          p.alive = true;
          p.action = 0;
        }
        p.active = true;
        p.armed = stars >= 2;
        p.actor.setWeapon(p.armed ? "pistol" : "fists");
      } else p.active = false;
    });
  }
  companion(player) {
    const p = this.people.find((p) => p.role === "companion");
    p.active = true;
    p.alive = true;
    p.hp = 100;
    p.x = player.x + 2;
    p.z = player.z + 2;
    p.name = "Imani’s witness";
    p.root.position.set(p.x, 0, p.z);
    return p;
  }
  update(dt, player, context) {
    if (
      Math.hypot(player.x - this.lastAnchor.x, player.z - this.lastAnchor.z) >
      65
    )
      this.distribute(player, false);
    this.ambientTime += dt;
    const actors = this.people;
    // Never hide active mission characters or nearby interactive people for the crowd budget.
    const range = p => Math.hypot(p.x-player.x,p.z-player.z);
    const nearbyPeople = actors.filter(p=>p.active && (p.role==="vendor"||p.role==="pedestrian")
      && range(p)<(mobile?48:95)).sort((a,b)=>range(a)-range(b));
    const crowd = new Set(nearbyPeople.slice(0,mobile?1:8));
    for (let i = 0; i < actors.length; i++) {
      const p = actors[i];
      const important = p.mission || p.role==="companion" || p.role==="police" || p.role==="gang";
      p.actor.present(p.active && (range(p)<6 || crowd.has(p) || (important && range(p)<(mobile?65:130))),dt);
      if (p.active && p.alive && p.role === "companion" && context.driving) {
        p.x = player.x + Math.cos(player.heading) * 0.35;
        p.z = player.z - Math.sin(player.heading) * 0.35;
        p.heading = player.heading;
        p.actor.present(true,0);
        p.root.position.set(p.x, -0.33, p.z);
        p.root.rotation.y = p.heading;
        p.actor.play("SitInCar");
        p.actor.update(dt, 0);
        continue;
      }
      const distance = Math.hypot(p.x - player.x, p.z - player.z);
      // Geometry visibility is managed separately from simulation.
      if (!p.active || distance > 170) continue;
      p.cooldown = Math.max(0, p.cooldown - dt);
      p.action = Math.max(0, p.action - dt);
      p.talk = Math.max(0, p.talk - dt);
      if (!p.alive) {
        p.actor.play("Death", true);
        p.actor.update(dt, 0);
        continue;
      }
      let speed = 0,
        tx = p.x,
        tz = p.z;
      if (p.role === "police" && context.wanted > 0) {
        if (distance > 2.1) {
          tx = player.x;
          tz = player.z;
          speed = distance > 8 ? 4.1 : 2.3;
        }
        if (p.armed && distance < 31 && p.cooldown === 0 && p.action === 0) {
          p.cooldown = 1.8 + Math.random();
          this.action(p, "Shoot", 0.35);
          context.policeShot(p);
        }
        if (distance < 2.5 && context.playerSpeed < 1.2) context.arrest(dt);
      } else if (p.role === "gang" && p.mission) {
        if (distance < 65) {
          tx = player.x;
          tz = player.z;
          speed = distance > (p.armed ? 12 : 1.8) ? 3.2 : 0;
          if (distance < (p.armed ? 32 : 2.2) && p.cooldown === 0) {
            p.cooldown = p.armed ? 1.9 : 1.2;
            this.action(p, p.armed ? "Shoot" : "Punch", 0.55);
            context.enemyAttack(p);
          }
        }
      } else if (p.role === "companion") {
        if (distance > 3) {
          tx = player.x;
          tz = player.z;
          speed = distance > 9 ? 4 : 2.6;
        }
      } else if (p.flee > 0) {
        p.flee -= dt;
        const from = p.fleeFrom || player,
          dx = p.x - from.x,
          dz = p.z - from.z,
          d = Math.max(1, Math.hypot(dx, dz));
        tx = p.x + (dx / d) * 10;
        tz = p.z + (dz / d) * 10;
        speed = 4.4;
      } else if (p.role === "pedestrian") {
        p.walkPhase += dt;
        if (Math.sin(p.walkPhase * 0.19 + p.group) > 0.86) {
          p.talk = 1;
        } else {
          if (
            !p.target ||
            Math.hypot(p.x - p.target.x, p.z - p.target.z) < 1.8
          ) {
            p.heading += Math.PI;
            p.target = {
              x: p.x + Math.sin(p.heading) * 34,
              z: p.z + Math.cos(p.heading) * 34,
            };
          }
          tx = p.target.x;
          tz = p.target.z;
          speed = p.baseSpeed;
        }
      }
      if (p.action > 0 || p.talk > 0) speed = 0;
      if (speed) {
        const yaw = Math.atan2(tx - p.x, tz - p.z);
        p.heading += turn(p.heading, yaw) * Math.min(1, dt * 6);
        const pos = { x: p.x, z: p.z };
        this.world.move(
          pos,
          Math.sin(p.heading) * speed * dt,
          Math.cos(p.heading) * speed * dt,
          0.32,
        );
        speed = Math.hypot(pos.x - p.x, pos.z - p.z) / Math.max(0.001, dt);
        p.x = pos.x;
        p.z = pos.z;
      }
      if (p.action === 0)
        p.actor.play(
          p.talk > 0
            ? "Talk"
            : speed > 3.8
              ? "Sprint"
              : speed > 2.1
                ? "Run"
                : speed > 0.1
                  ? "Walk"
                  : "Idle",
        );
      p.speed = speed;
      p.root.position.set(p.x, 0, p.z);
      p.root.rotation.y = p.heading;
      if (distance < 105 || p.role === "gang" || p.role === "police")
        p.actor.update(dt, speed);
    }
    if (this.ambientTime > 12) {
      this.ambientTime = 0;
      const nearby = actors.filter(
        (p) =>
          p.active &&
          p.alive &&
          p.role === "pedestrian" &&
          Math.hypot(p.x - player.x, p.z - player.z) < 18,
      );
      if (nearby.length && !context.wanted) {
        const p = nearby[Math.floor(Math.random() * nearby.length)],
          d = this.world.districtAt(player.x, player.z),
          lines = AMBIENT_LINES[d.kind] ||
            AMBIENT_LINES.general || ["The last bus will be here soon."];
        this.onMessage(
          p.name,
          lines[Math.floor(Math.random() * lines.length)],
          false,
        );
        p.talk = 2.5;
      }
    }
  }
  deactivateMission() {
    this.people.forEach((p) => {
      if (p.role === "gang" || p.role === "companion") {
        p.active = false;
        p.mission = false;
      }
    });
  }
}
