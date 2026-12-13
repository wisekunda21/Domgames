import { mobile } from "./characters.js";
import { carMesh } from "./vehicles.js";
const angle = (from, to) =>
  Math.atan2(Math.sin(to - from), Math.cos(to - from));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export class Traffic {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.cars = [];
    this.graph = world.graph;
    this.time = 0;
    this.roadblock = [];
    this.anchor = { x: 99999, z: 99999 };
    this.spawn();
  }
  create(type, x, z, heading, parked) {
    const palette = [
        0x6d8d85, 0xd2c3a1, 0xac5c48, 0x657f95, 0xc4aa5e, 0x8c816f, 0x587769,
      ],
      design = type !== "sedan" ? type : this.cars.length===0 ? "coupe" :
        ["hatch","sedan","pickup","sedan","coupe"][this.cars.length%5],
      mesh = carMesh(
        type,
        type === "patrol"
          ? 0x354e60
          : type === "taxi"
            ? 0xd1b453
            : palette[this.cars.length % palette.length], design,
      );
    const car = {
      id: "car-" + this.cars.length,
      type,
      root: mesh.root,
      present: mesh.present,
      design,
      wheels: mesh.wheels,
      paint: mesh.paint,
      lights: mesh.lights,
      x,
      z,
      heading: heading || 0,
      speed: 0,
      hp: 100,
      fuel: 100,
      parked: !!parked,
      owned: this.cars.length === 0,
      driver: !parked,
      stolen: false,
      active: true,
      node: 0,
      next: 0,
      lane: 3.3,
      stop: 0,
      targetSpeed: type === "minibus" ? 9 : 12,
      damageCooldown: 0,
      siren: false,
      sirenActive: false,
    };
    car.root.position.set(x, 0, z);
    car.root.rotation.y = car.heading;
    car.root.visible=false;
    this.scene.add(car.root);
    this.cars.push(car);
    this.assignRoad(car);
    return car;
  }
  spawn() {
    this.create("sedan", 9, 30, Math.PI, true);
    for (let i = 0; i < 28; i++) {
      const edge = this.graph.edges[i % this.graph.edges.length],
        a = this.graph.nodes[edge.a],
        b = this.graph.nodes[edge.b],
        t = 0.15 + (i % 5) * 0.16,
        dx = b.x - a.x,
        dz = b.z - a.z,
        length = Math.hypot(dx, dz);
      const car = this.create(
        i % 9 === 0
          ? "patrol"
          : i % 6 === 0
            ? "minibus"
            : i % 4 === 0
              ? "taxi"
              : "sedan",
        a.x + dx * t + (dz / length) * 3.3,
        a.z + dz * t - (dx / length) * 3.3,
        Math.atan2(dx, dz),
        false,
      );
      car.node = edge.a;
      car.next = edge.b;
    }
    const parking = [
      [-18, 56],
      [117, -170],
      [315, 213],
      [-199, 145],
      [-244, -151],
      [365, -205],
      [-198, 658],
      [-195, 1048],
      [944, -60],
      [467, -455],
      [-239, 340],
      [118, 160],
    ];
    parking.forEach((p, i) =>
      this.create(
        i % 4 === 0 ? "minibus" : "sedan",
        p[0],
        p[1],
        i % 2 ? 0 : Math.PI,
        true,
      ),
    );
  }
  assignRoad(car) {
    let distance = Infinity,
      best = this.graph.edges[0];
    this.graph.edges.forEach((edge) => {
      const a = this.graph.nodes[edge.a],
        b = this.graph.nodes[edge.b],
        mx = (a.x + b.x) / 2,
        mz = (a.z + b.z) / 2,
        d = Math.hypot(car.x - mx, car.z - mz);
      if (d < distance) {
        distance = d;
        best = edge;
      }
    });
    if (best) {
      car.node = best.a;
      car.next = best.b;
    }
  }
  nextNode(car, player, chasing) {
    const n = this.graph.nodes[car.next],
      options = n.next.filter((id) => id !== car.node),
      list = options.length ? options : n.next;
    if (!list.length) return car.node;
    if (chasing) {
      let best = list[0],
        d = Infinity;
      list.forEach((id) => {
        const node = this.graph.nodes[id],
          distance = Math.hypot(node.x - player.x, node.z - player.z);
        if (distance < d) {
          d = distance;
          best = id;
        }
      });
      return best;
    }
    return list[Math.floor(Math.random() * list.length)];
  }
  update(dt, player, wanted, controlled) {
    this.time += dt;
    if (Math.hypot(player.x - this.anchor.x, player.z - this.anchor.z) > 110) {
      this.recycle(player, controlled);
      this.anchor = { x: player.x, z: player.z };
    }
    const detailed = mobile ? controlled || this.nearest(player.x,player.z,22) : null;
    this.cars.forEach((car) => {
      car.damageCooldown = Math.max(0, car.damageCooldown - dt);
      car.sirenActive = car.siren || (car.type === "patrol" && wanted > 0);
      const distance = Math.hypot(car.x - player.x, car.z - player.z);
      car.present(car.active && (car===controlled || distance < (mobile?75:160)),
        car===controlled || car.sirenActive ? 0 : mobile && car!==detailed ? 50 : distance);
      if (
        car === controlled ||
        car.parked ||
        !car.active ||
        distance > 450 ||
        car.hp <= 0
      ) {
        this.sync(car);
        return;
      }
      const a = this.graph.nodes[car.node],
        b = this.graph.nodes[car.next];
      if (!a || !b) return;
      const dx = b.x - a.x,
        dz = b.z - a.z,
        length = Math.hypot(dx, dz),
        targetX = b.x + (dz / length) * car.lane,
        targetZ = b.z - (dx / length) * car.lane,
        dist = Math.hypot(targetX - car.x, targetZ - car.z);
      if (dist < 3) {
        const next = this.nextNode(
          car,
          player,
          wanted > 0 && car.type === "patrol",
        );
        car.node = car.next;
        car.next = next;
        car.stop = 0.45;
      }
      let speed = car.targetSpeed;
      if (car.type === "patrol" && wanted > 0)
        speed = 18 + Math.min(7, wanted * 2);
      if (car.stop > 0) {
        car.stop -= dt;
        speed = 0;
      }
      if (dist < 15) speed = Math.min(speed, 7);
      const desired = Math.atan2(targetX - car.x, targetZ - car.z);
      car.heading += angle(car.heading, desired) * Math.min(1, dt * 3.5);
      for (let i = 0; i < this.cars.length; i++) {
        const other = this.cars[i];
        if (other === car || !other.active) continue;
        const rx = other.x - car.x,
          rz = other.z - car.z,
          front = rx * Math.sin(car.heading) + rz * Math.cos(car.heading),
          side = rx * Math.cos(car.heading) - rz * Math.sin(car.heading);
        if (front > 0 && front < 8 && Math.abs(side) < 2.1) speed = 0;
      }
      if (
        Math.hypot(player.x - car.x, player.z - car.z) < 5 &&
        controlled !== car
      )
        speed = 0;
      car.speed += (speed - car.speed) * Math.min(1, dt * 2.8);
      car.x += Math.sin(car.heading) * car.speed * dt;
      car.z += Math.cos(car.heading) * car.speed * dt;
      this.sync(car);
    });
  }
  recycle(player, controlled) {
    const edges = this.graph.edges
      .map((e) => {
        const a = this.graph.nodes[e.a],
          b = this.graph.nodes[e.b];
        const dx = b.x - a.x,
          dz = b.z - a.z,
          t = clamp(
            ((player.x - a.x) * dx + (player.z - a.z) * dz) /
              (dx * dx + dz * dz),
            0,
            1,
          );
        return {
          edge: e,
          d: Math.hypot(a.x + dx * t - player.x, a.z + dz * t - player.z),
        };
      })
      .sort((a, b) => a.d - b.d)
      .slice(0, 8);
    let index = 0;
    this.cars.forEach((car) => {
      if (
        car === controlled ||
        car.parked ||
        !car.active ||
        Math.hypot(car.x - player.x, car.z - player.z) < 190
      )
        return;
      const e = edges[index++ % edges.length].edge,
        a = this.graph.nodes[e.a],
        b = this.graph.nodes[e.b],
        dx = b.x - a.x,
        dz = b.z - a.z,
        length = Math.hypot(dx, dz);
      let t = clamp(
        ((player.x - a.x) * dx + (player.z - a.z) * dz) / (length * length) +
          (Math.random() - 0.5) * Math.min(0.8, 180 / length),
        0.06,
        0.94,
      );
      if (index % 2) {
        car.node = e.a;
        car.next = e.b;
        car.x = a.x + dx * t + (dz / length) * 3.3;
        car.z = a.z + dz * t - (dx / length) * 3.3;
        car.heading = Math.atan2(dx, dz);
      } else {
        car.node = e.b;
        car.next = e.a;
        car.x = a.x + dx * t - (dz / length) * 3.3;
        car.z = a.z + dz * t + (dx / length) * 3.3;
        car.heading = Math.atan2(-dx, -dz);
      }
      car.speed = 5;
      car.hp = 100;
      this.sync(car);
    });
  }
  drive(car, dt, input, world) {
    const movement = input.movement(),
      throttle = (input.gas ? 1 : 0) + (movement.z < -0.1 ? -movement.z : 0),
      reverse = input.brake || movement.z > 0.1;
    car.parked = true;
    car.driver = false;
    let acceleration = throttle * 13;
    if (reverse) acceleration = car.speed > 2 ? -25 : -8;
    if (!throttle && !reverse) acceleration = -car.speed * 1.2;
    if (car.fuel <= 0 || car.hp <= 0) acceleration = -car.speed * 1.6;
    car.speed = clamp(
      car.speed + acceleration * dt,
      -9,
      38 * (0.35 + car.hp * 0.0065),
    );
    const steering = movement.x;
    car.heading -=
      steering *
      Math.min(1, Math.abs(car.speed) / 5) *
      dt *
      1.25 *
      (car.speed < 0 ? -1 : 1);
    const oldX = car.x,
      oldZ = car.z;
    const target = { x: car.x, z: car.z };
    world.move(
      target,
      Math.sin(car.heading) * car.speed * dt,
      Math.cos(car.heading) * car.speed * dt,
      1.2,
    );
    // Separating-axis collision keeps vehicles and roadblocks solid even at walking
    // speed. Damage has a cooldown; physical separation deliberately does not.
    let vehicleImpact = 0;
    const aRight = { x: Math.cos(car.heading), z: -Math.sin(car.heading) };
    const aForward = { x: Math.sin(car.heading), z: Math.cos(car.heading) };
    const aLength = car.type === "minibus" ? 2.85 : 2.3;
    this.cars.forEach((other) => {
      if (
        other === car ||
        !other.active ||
        Math.hypot(target.x - other.x, target.z - other.z) > 7
      )
        return;
      const bRight = {
        x: Math.cos(other.heading),
        z: -Math.sin(other.heading),
      };
      const bForward = {
        x: Math.sin(other.heading),
        z: Math.cos(other.heading),
      };
      const bLength = other.type === "minibus" ? 2.85 : 2.3;
      const axes = [aRight, aForward, bRight, bForward];
      const dx = target.x - other.x,
        dz = target.z - other.z;
      let penetration = Infinity,
        push = null,
        direction = 1;
      for (let i = 0; i < axes.length; i++) {
        const axis = axes[i];
        const projection = dx * axis.x + dz * axis.z;
        const ar =
          Math.abs(axis.x * aRight.x + axis.z * aRight.z) * 1.04 +
          Math.abs(axis.x * aForward.x + axis.z * aForward.z) * aLength;
        const br =
          Math.abs(axis.x * bRight.x + axis.z * bRight.z) * 1.04 +
          Math.abs(axis.x * bForward.x + axis.z * bForward.z) * bLength;
        const overlap = ar + br - Math.abs(projection);
        if (overlap <= 0) return;
        if (overlap < penetration) {
          penetration = overlap;
          push = axis;
          direction = projection >= 0 ? 1 : -1;
        }
      }
      if (!push) return;
      target.x += push.x * direction * (penetration + 0.015);
      target.z += push.z * direction * (penetration + 0.015);
      const relative = Math.abs(car.speed - other.speed);
      if (relative > 3 && car.damageCooldown === 0) {
        vehicleImpact = Math.max(vehicleImpact, relative);
        car.hp = Math.max(0, car.hp - relative * 0.5);
        other.hp = Math.max(0, other.hp - relative * 0.5);
        car.damageCooldown = 0.6;
        other.damageCooldown = 0.6;
      }
      other.speed = 0;
      other.stop = 1.5;
      car.speed = relative > 3 ? -car.speed * 0.12 : 0;
    });
    const expected = Math.abs(car.speed) * dt,
      moved = Math.hypot(target.x - oldX, target.z - oldZ);
    let impact = 0;
    if (
      expected > 0.08 &&
      moved < expected * 0.65 &&
      car.damageCooldown === 0
    ) {
      impact = Math.abs(car.speed);
      car.hp = Math.max(0, car.hp - impact * 0.8);
      car.speed *= -0.2;
      car.damageCooldown = 0.5;
    }
    car.x = target.x;
    car.z = target.z;
    car.fuel = Math.max(0, car.fuel - Math.abs(car.speed) * dt * 0.005);
    this.sync(car);
    return Math.max(impact, vehicleImpact);
  }
  sync(car) {
    car.root.position.set(car.x, 0, car.z);
    car.root.rotation.y = car.heading;
    car.wheels.forEach((w) => (w.rotation.x = -this.time * car.speed * 2.1));
    if (car.lights) {
      car.lights.red.visible = car.sirenActive && Math.sin(this.time * 13) > 0;
      car.lights.blue.visible = car.sirenActive && !car.lights.red.visible;
    }
  }
  nearest(x, z, radius) {
    let best = null,
      dist = radius || 5;
    this.cars.forEach((car) => {
      const d = Math.hypot(x - car.x, z - car.z);
      if (d < dist && car.hp > 0 && car.active) {
        dist = d;
        best = car;
      }
    });
    return best;
  }
  setRoadblocks(level, player) {
    if (level < 3) {
      this.roadblock.forEach((c) => {
        c.active = false;
        c.root.visible = false;
      });
      return;
    }
    if (this.roadblock.length && this.roadblock.some((c) => c.active)) return;
    const road = this.world.graph.edges.reduce((best, e) => {
      const a = this.graph.nodes[e.a],
        b = this.graph.nodes[e.b],
        d = Math.hypot((a.x + b.x) / 2 - player.x, (a.z + b.z) / 2 - player.z);
      return !best || d < best.d ? { e, d } : best;
    }, null);
    if (!road) return;
    const a = this.graph.nodes[road.e.a],
      b = this.graph.nodes[road.e.b],
      vertical = Math.abs(a.x - b.x) < 1,
      x = vertical ? a.x : player.x + 35,
      z = vertical ? player.z + 35 : a.z;
    for (let i = 0; i < 2; i++) {
      let c = this.roadblock[i];
      if (!c) {
        c = this.create(
          "patrol",
          x + (vertical ? (i - 0.5) * 7 : 0),
          z + (vertical ? 0 : (i - 0.5) * 7),
          vertical ? Math.PI / 2 : 0,
          true,
        );
        this.roadblock.push(c);
      }
      c.active = true;
      c.parked = true;
      c.x = x + (vertical ? (i - 0.5) * 7 : 0);
      c.z = z + (vertical ? 0 : (i - 0.5) * 7);
      c.heading = vertical ? Math.PI / 2 : 0;
      this.sync(c);
    }
  }
}
