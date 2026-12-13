import * as THREE from "../../dom-after-dark/assets/three.module.js";
import { DISTRICTS, ROADS, PLACES } from "./world-data.js";

/* Geometry is original, batched by 128 m chunk. Distant chunks are removed from traversal.
   Only a small active neighbourhood has scene objects, while collision and road metadata persist. */
const CHUNK = 128;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function seeded(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
function closestPoint(x, z, road) {
  const dx = road.x2 - road.x1,
    dz = road.z2 - road.z1,
    t = clamp(
      ((x - road.x1) * dx + (z - road.z1) * dz) / (dx * dx + dz * dz),
      0,
      1,
    );
  return { x: road.x1 + dx * t, z: road.z1 + dz * t, t };
}
export function nearestRoad(x, z) {
  let best = null,
    dist = Infinity;
  ROADS.forEach((r) => {
    const p = closestPoint(x, z, r),
      d = Math.hypot(x - p.x, z - p.z);
    if (d < dist) {
      best = { road: r, point: p, distance: d };
      dist = d;
    }
  });
  return best;
}
export class CityWorld {
  constructor(scene) {
    this.scene = scene;
    this.chunks = new Map();
    this.colliders = new Map();
    this.signs = [];
    this.meshCount = 0;
    this.rng = seeded(93041);
    this.matrix = new THREE.Matrix4();
    this.transform = new THREE.Object3D();
    this.geometry = {
      box: new THREE.BoxGeometry(1, 1, 1),
      cylinder: new THREE.CylinderGeometry(0.5, 0.5, 1, 7),
      cone: new THREE.ConeGeometry(0.5, 1, 7),
      tree: new THREE.DodecahedronGeometry(0.5, 0),
      sphere: new THREE.IcosahedronGeometry(0.5, 0),
    };
    this.material = new THREE.MeshLambertMaterial({ vertexColors: false });
    this.build();
    this.graph = this.buildGraph();
  }
  chunk(x, z) {
    const key = Math.floor(x / CHUNK) + "," + Math.floor(z / CHUNK);
    let c = this.chunks.get(key);
    if (!c) {
      c = {
        key,
        x: (Math.floor(x / CHUNK) + 0.5) * CHUNK,
        z: (Math.floor(z / CHUNK) + 0.5) * CHUNK,
        group: new THREE.Group(),
        batches: {},
        active: false,
      };
      this.chunks.set(key, c);
    }
    return c;
  }
  part(geo, x, y, z, sx, sy, sz, color, rotation) {
    const c = this.chunk(x, z);
    if (!c.batches[geo]) c.batches[geo] = [];
    c.batches[geo].push({
      x,
      y,
      z,
      sx,
      sy,
      sz,
      color,
      rotation: rotation || 0,
    });
  }
  collider(x, z, w, d) {
    const box = { x, z, w, d };
    const minX = Math.floor((x - w / 2) / CHUNK),
      maxX = Math.floor((x + w / 2) / CHUNK),
      minZ = Math.floor((z - d / 2) / CHUNK),
      maxZ = Math.floor((z + d / 2) / CHUNK);
    for (let ix = minX; ix <= maxX; ix++)
      for (let iz = minZ; iz <= maxZ; iz++) {
        const key = ix + "," + iz;
        if (!this.colliders.has(key)) this.colliders.set(key, []);
        this.colliders.get(key).push(box);
      }
  }
  label(text, x, y, z, width, rotation, bg, small) {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = small ? 80 : 128;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = bg || "#153d33";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#e5cf9e";
    ctx.lineWidth = 5;
    ctx.strokeRect(6, 6, 500, canvas.height - 12);
    ctx.fillStyle = "#fff3d8";
    ctx.font = "bold " + (text.length > 23 ? 25 : 34) + "px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text.toUpperCase(), 256, canvas.height / 2, 477);
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 1;
    const mat = new THREE.MeshBasicMaterial({ map, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(width, (width * canvas.height) / 512),
      mat,
    );
    mesh.position.set(x, y, z);
    mesh.rotation.y = rotation || 0;
    this.chunk(x, z).group.add(mesh);
    this.signs.push(mesh);
    return mesh;
  }
  building(x, z, w, d, h, color) {
    const r = this.rng;
    this.part("box", x, h / 2, z, w, h, d, color);
    this.part("box", x, h + 0.2, z, w + 0.5, 0.4, d + 0.5, 0xa89072);
    const rows = Math.max(1, Math.floor(h / 4)),
      cols = Math.max(2, Math.floor(w / 3));
    for (let j = 0; j < rows; j++)
      for (let k = 0; k < cols; k++) {
        this.part(
          "box",
          x - w / 2 + ((k + 0.5) * w) / cols,
          2 + j * 3.5,
          z + d / 2 + 0.04,
          (w / cols) * 0.55,
          1.65,
          0.08,
          j % 2 ? 0x719a9c : 0x416c74,
        );
        this.part(
          "box",
          x - w / 2 + ((k + 0.5) * w) / cols,
          2 + j * 3.5,
          z - d / 2 - 0.04,
          (w / cols) * 0.55,
          1.65,
          0.08,
          0x476e77,
        );
      }
    if (h > 15) this.part("box", x, h + 1, z, 3, 1.7, 4, 0xc2b8a0);
    else if (r() > 0.5)
      this.part("box", x, h + 0.8, z, w * 0.8, 1.2, d * 0.65, 0x785c47);
    this.collider(x, z, w, d);
  }
  tree(x, z, size) {
    this.part("cylinder", x, size * 0.42, z, 0.28, size * 0.85, 0.28, 0x6b4b31);
    this.part("tree", x, size, z, size * 0.8, size * 0.9, size * 0.8, 0x597441);
    this.part(
      "tree",
      x + 0.6,
      size * 1.23,
      z - 0.1,
      size * 0.7,
      size * 0.7,
      size * 0.7,
      0x73864d,
    );
  }
  market(district) {
    const r = this.rng;
    for (let row = 0; row < 4; row++)
      for (let col = 0; col < 7; col++) {
        const x = district.x - 33 + col * 10,
          z = district.z - 29 + row * 12;
        if (nearestRoad(x, z).distance < 13) continue;
        const color = [0xdda345, 0x488c80, 0xad5e49, 0x4d7891][(row + col) % 4];
        this.part("box", x, 2.55, z, 6, 0.3, 5, color);
        this.part("box", x, 1, z, 5.5, 0.7, 2.8, 0x886b45);
        for (let side of [-1, 1])
          for (let front of [-1, 1])
            this.part(
              "box",
              x + side * 2.65,
              1.25,
              z + front * 2.1,
              0.14,
              2.5,
              0.14,
              0x6d4931,
            );
        for (let basket = 0; basket < 3; basket++) {
          this.part(
            "box",
            x - 1.8 + basket * 1.8,
            1.5,
            z,
            1.4,
            0.35,
            1.7,
            0x6a492e,
          );
          for (let fruit = 0; fruit < 5; fruit++)
            this.part(
              "sphere",
              x - 2.1 + basket * 1.8 + r() * 0.8,
              1.85,
              z - 0.5 + r(),
              0.35,
              0.3,
              0.35,
              [0xa0ac4c, 0xe8ba45, 0xb84b36][basket],
            );
        }
      }
    this.label(
      "SOWETO MARKET • FRESH EVERY DAY",
      district.x,
      5,
      district.z - 39,
      19,
      0,
      "#8f6239",
    );
  }
  build() {
    const r = this.rng;
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(3000, 3000),
      new THREE.MeshLambertMaterial({ color: 0xa1976e }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.14;
    ground.receiveShadow = true;
    this.scene.add(ground);
    ROADS.forEach((road) => {
      const dx = road.x2 - road.x1,
        dz = road.z2 - road.z1,
        length = Math.hypot(dx, dz),
        yaw = Math.atan2(dx, dz),
        mx = (road.x1 + road.x2) / 2,
        mz = (road.z1 + road.z2) / 2,
        width = road.width || 18;
      const pavement = new THREE.Mesh(
        new THREE.BoxGeometry(width + 7, 0.16, length + 6),
        new THREE.MeshLambertMaterial({ color: 0xa5a28d }),
      );
      pavement.position.set(mx, -0.035, mz);
      pavement.rotation.y = yaw;
      this.scene.add(pavement);
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(width, length),
        new THREE.MeshLambertMaterial({ color: 0x3a4140 }),
      );
      mesh.rotation.x = -Math.PI / 2;
      mesh.rotation.z = yaw;
      mesh.position.set(mx, 0.085, mz);
      mesh.receiveShadow = true;
      this.scene.add(mesh);
      for (let t = 0; t < length; t += 13) {
        const x = road.x1 + (dx * t) / length,
          z = road.z1 + (dz * t) / length;
        this.part("box", x, 0.103, z, 0.16, 0.025, 5.5, 0xe8d9a6, yaw);
      }
      for (let t = 20; t < length; t += 65) {
        const x =
            road.x1 + (dx * t) / length + Math.cos(yaw) * (width / 2 + 2.2),
          z = road.z1 + (dz * t) / length - Math.sin(yaw) * (width / 2 + 2.2);
        this.part("cylinder", x, 3, z, 0.13, 6, 0.13, 0x53594f);
        this.part(
          "box",
          x - 0.5 * Math.cos(yaw),
          6,
          z + 0.5 * Math.sin(yaw),
          1.5,
          0.2,
          0.55,
          0xf2cf84,
          yaw,
        );
      }
      if (length > 130)
        this.label(
          road.name || "Lusaka road",
          mx + Math.cos(yaw) * (width / 2 + 1.8),
          3,
          mz - Math.sin(yaw) * (width / 2 + 1.8),
          6,
          yaw,
          "#205642",
          true,
        );
    });
    DISTRICTS.forEach((d, index) => {
      const kind = d.kind || "residential",
        radius = d.r || 85;
      const col = d.color || 0xbfa47b;
      this.label(d.name, d.x, 6, d.z - 12, 15, 0, "#244d38");
      if (kind === "market") this.market(d);
      const step =
        kind === "cbd" || kind === "commercial"
          ? 24
          : kind === "industrial"
            ? 32
            : 24;
      for (let x = d.x - radius * 0.8; x < d.x + radius * 0.8; x += step) {
        for (let z = d.z - radius * 0.8; z < d.z + radius * 0.8; z += step) {
          let px = x + (r() - 0.5) * 5,
            pz = z + (r() - 0.5) * 5;
          if (
            Math.hypot(px - d.x, pz - d.z) > radius ||
            nearestRoad(px, pz).distance < 24 ||
            PLACES.some((p) => Math.hypot(p.x - px, p.z - pz) < 22)
          )
            continue;
          if (kind === "park" || kind === "market") {
            if (r() > 0.45) this.tree(px, pz, 4 + r() * 2);
            continue;
          }
          const w = kind === "industrial" ? 20 : 10 + r() * 8,
            depth = kind === "industrial" ? 21 : 11 + r() * 5,
            h =
              kind === "cbd" || kind === "commercial"
                ? 12 + r() * 31
                : kind === "industrial"
                  ? 6 + r() * 4
                  : kind === "residential"
                    ? 5 + r() * 5
                    : 3.5 + r() * 3;
          const color = new THREE.Color(col);
          color.offsetHSL(
            (r() - 0.5) * 0.04,
            (r() - 0.5) * 0.1,
            (r() - 0.5) * 0.17,
          );
          this.building(px, pz, w, depth, h, color.getHex());
          if (kind !== "cbd" && r() > 0.4)
            this.tree(px + w * 0.65, pz, 4 + r() * 2);
        }
      }
      for (let i = 0; i < 20; i++) {
        const x = d.x + (r() - 0.5) * radius * 1.7,
          z = d.z + (r() - 0.5) * radius * 1.7;
        if (
          nearestRoad(x, z).distance > 15 &&
          !PLACES.some((p) => Math.hypot(p.x - x, p.z - z) < 15)
        )
          this.tree(x, z, 3 + r() * 3);
      }
    });
    // Distinct silhouettes beyond the city: quarry ridges, riverbank and farming strips.
    const river = new THREE.Mesh(
      new THREE.PlaneGeometry(170, 330),
      new THREE.MeshLambertMaterial({ color: 0x5f9995 }),
    );
    river.rotation.x = -Math.PI / 2;
    river.position.set(45, -0.025, 1090);
    this.chunk(45, 1090).group.add(river);
    for (let i = 0; i < 6; i++) {
      this.part(
        "cone",
        -350 - i * 17,
        7 + (i % 3) * 2,
        704 + (i % 3) * 30,
        45,
        18 + (i % 3) * 4,
        55,
        0x9f9a85,
      );
      this.part("cylinder", -151 + i * 7, 5, 743, 4, 10, 4, 0xc0b8a1);
    }
    for (let i = 0; i < 7; i++) {
      this.part(
        "box",
        1060,
        0.03,
        -165 + i * 27,
        100,
        0.12,
        15,
        i % 2 ? 0x8c9a54 : 0xa18d53,
      );
      for (let j = 0; j < 9; j++)
        this.part(
          "tree",
          1018 + j * 10,
          1.05,
          -165 + i * 27,
          1.5,
          2.1,
          1.5,
          0x719349,
        );
    }
    PLACES.filter(
      (p) => p.type === "market" && p.district !== "soweto",
    ).forEach((p) => {
      for (let i = 0; i < 8; i++) {
        const x = p.x + ((i % 4) - 1.5) * 6,
          z = p.z + 9 + Math.floor(i / 4) * 7;
        if (nearestRoad(x, z).distance < 14) continue;
        const color =
          p.district === "kafue"
            ? 0x4b8995
            : p.district === "chongwe"
              ? 0x6a9851
              : 0xb68e55;
        this.part("box", x, 2.5, z, 5, 0.2, 4, color);
        this.part("box", x, 1, z, 4.5, 0.6, 2.6, 0x846039);
        for (const side of [-1, 1]) {
          this.part("box", x + side * 2, 1.2, z, 0.12, 2.5, 0.12, 0x765238);
          this.part(
            "sphere",
            x + side,
            1.5,
            z,
            1.2,
            0.6,
            1.2,
            side > 0 ? 0xd6b351 : 0x9ba95e,
          );
        }
      }
    });
    PLACES.forEach((p, i) => {
      const near = nearestRoad(p.x, p.z);
      let nx = p.x - near.point.x,
        nz = p.z - near.point.z,
        dist = Math.hypot(nx, nz);
      if (dist < 0.5) {
        nx = 1;
        nz = 0;
        dist = 1;
      }
      nx /= dist;
      nz /= dist;
      const yaw = Math.atan2(-nx, -nz),
        bx = p.x + nx * 9,
        bz = p.z + nz * 9;
      const color =
        {
          bank: 0xd6c9ab,
          police: 0x607987,
          hospital: 0xe4d9bd,
          petrol: 0xc1b894,
          market: 0xba8b4e,
          weapons: 0x716451,
          church: 0xe1d3ae,
          mosque: 0x93b6a1,
          school: 0xb4a072,
          bar: 0x905e4a,
        }[p.type] || 0xc1a37a;
      if (p.type === "park") {
        for (let t = 0; t < 8; t++)
          this.tree(
            p.x + (r() - 0.5) * 30,
            p.z + (r() - 0.5) * 30,
            4 + r() * 2,
          );
        this.part("box", bx, 0, bz, 24, 0.1, 21, 0x768352);
      } else if (p.type === "petrol") {
        this.part("box", p.x, 4.3, p.z, 14, 0.35, 10, 0xd9ccaa);
        for (let s of [-1, 1]) {
          this.part("box", p.x + s * 5, 2.2, p.z, 0.35, 4.2, 0.35, 0xc4b99c);
          this.part("box", p.x + s * 3.2, 1, p.z, 1.1, 2, 0.9, 0xa43e32);
          this.part(
            "box",
            p.x + s * 3.2,
            1.5,
            p.z + 0.47,
            0.7,
            0.45,
            0.05,
            0x303d39,
          );
        }
        this.building(bx, bz, 9, 7, 3.5, color);
      } else if (p.type === "stadium") {
        this.part("box", bx, 0.2, bz, 42, 0.35, 30, 0x738847);
        for (let s of [-1, 1]) {
          this.part("box", bx + s * 25, 4, bz, 7, 8, 39, 0x9c997c);
          this.part("box", bx, 2, bz + s * 19, 54, 4, 5, 0xb5a17c);
        }
      } else {
        const w = p.type === "bank" || p.type === "hospital" ? 19 : 12,
          depth = p.type === "bank" ? 13 : 10,
          h = p.type === "bank" ? 12 : p.type === "hospital" ? 16 : 5;
        this.building(bx, bz, w, depth, h, color);
        const faceX =
            bx -
            nx * ((Math.abs(nx) * w) / 2 + (Math.abs(nz) * depth) / 2 + 0.12),
          faceZ =
            bz -
            nz * ((Math.abs(nx) * w) / 2 + (Math.abs(nz) * depth) / 2 + 0.12);
        this.label(
          p.name,
          faceX,
          Math.min(4, h - 1),
          faceZ,
          Math.min(11, w - 0.5),
          yaw,
          p.type === "police"
            ? "#1d4359"
            : p.type === "bank"
              ? "#5a4d31"
              : "#214b38",
        );
        this.part("box", p.x, 2.7, p.z, 8, 0.22, 3, 0xb7764d, yaw);
        this.part(
          "box",
          bx - nx * 5.2,
          1.5,
          bz - nz * 5.2,
          1.3,
          2.8,
          0.12,
          0x294b42,
          yaw,
        );
        if (p.type === "church") {
          this.part("box", bx, 8, bz, 0.4, 5, 0.4, 0xd3bd8e);
          this.part("box", bx, 9, bz, 2.5, 0.4, 0.4, 0xd3bd8e);
        }
        if (p.type === "mosque") {
          this.part("sphere", bx, 6, bz, 7, 4, 7, 0x6e9b89);
          this.part("cylinder", bx + 7, 5, bz, 1, 10, 1, 0xc6c4a2);
        }
        if (p.type === "hospital") {
          this.part("box", bx, 11, bz + 5.1, 4, 0.75, 0.1, 0xb7493f);
          this.part("box", bx, 11, bz + 5.15, 0.75, 4, 0.1, 0xb7493f);
        }
      }
      this.part("cylinder", p.x, 0.12, p.z, 2.4, 0.12, 2.4, 0xc9ae6e);
    });
    // Agricultural margins and low distant hills give the highway room to breathe.
    for (let i = 0; i < 160; i++) {
      const x = (r() - 0.5) * 2200,
        z = (r() - 0.5) * 2200;
      if (
        nearestRoad(x, z).distance > 25 &&
        DISTRICTS.every((d) => Math.hypot(x - d.x, z - d.z) > (d.r || 85))
      )
        this.tree(x, z, 3 + r() * 4);
    }
    this.chunks.forEach((c) => {
      Object.keys(c.batches).forEach((kind) => {
        const items = c.batches[kind],
          mesh = new THREE.InstancedMesh(
            this.geometry[kind],
            this.material,
            items.length,
          );
        items.forEach((item, i) => {
          const o = this.transform;
          o.position.set(item.x, item.y, item.z);
          o.rotation.set(0, item.rotation, 0);
          o.scale.set(item.sx, item.sy, item.sz);
          o.updateMatrix();
          mesh.setMatrixAt(i, o.matrix);
          mesh.setColorAt(i, new THREE.Color(item.color));
        });
        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
        mesh.frustumCulled = false;
        mesh.receiveShadow = true;
        mesh.castShadow = false;
        c.group.add(mesh);
        this.meshCount += 1;
      });
      delete c.batches;
    });
  }
  update(x, z) {
    this.chunks.forEach((c) => {
      const active = Math.abs(c.x - x) < 310 && Math.abs(c.z - z) < 310;
      if (active && !c.active) {
        this.scene.add(c.group);
        c.active = true;
      } else if (!active && c.active) {
        this.scene.remove(c.group);
        c.active = false;
      }
    });
  }
  move(position, dx, dz, radius) {
    let nx = position.x + dx,
      nz = position.z + dz;
    const key = Math.floor(nx / CHUNK) + "," + Math.floor(nz / CHUNK),
      list = this.colliders.get(key) || [];
    for (let k = 0; k < list.length; k++) {
      const b = list[k],
        minX = b.x - b.w / 2 - radius,
        maxX = b.x + b.w / 2 + radius,
        minZ = b.z - b.d / 2 - radius,
        maxZ = b.z + b.d / 2 + radius;
      if (nx > minX && nx < maxX && nz > minZ && nz < maxZ) {
        const options = [
            Math.abs(nx - minX),
            Math.abs(nx - maxX),
            Math.abs(nz - minZ),
            Math.abs(nz - maxZ),
          ],
          m = Math.min.apply(null, options);
        if (m === options[0]) nx = minX;
        else if (m === options[1]) nx = maxX;
        else if (m === options[2]) nz = minZ;
        else nz = maxZ;
      }
    }
    position.x = clamp(nx, -1190, 1190);
    position.z = clamp(nz, -1190, 1190);
    return Math.hypot(nx - (position.x - dx), nz - (position.z - dz));
  }
  districtAt(x, z) {
    let best = null,
      dist = Infinity;
    DISTRICTS.forEach((d) => {
      const n = Math.hypot(x - d.x, z - d.z);
      if (n < dist) {
        best = d;
        dist = n;
      }
    });
    return dist < (best.r || 85) * 1.35
      ? best
      : {
          id: "highway",
          name: "Great East / South Highway",
          x,
          z,
          kind: "highway",
        };
  }
  buildGraph() {
    const nodes = [],
      edges = [],
      lookup = {};
    const add = (x, z) => {
      const key = x.toFixed(1) + "," + z.toFixed(1);
      if (lookup[key] !== undefined) return lookup[key];
      const id = nodes.length;
      nodes.push({ id, x, z, next: [] });
      lookup[key] = id;
      return id;
    };
    ROADS.forEach((r) => {
      const cuts = [
          { x: r.x1, z: r.z1, t: 0 },
          { x: r.x2, z: r.z2, t: 1 },
        ],
        dx = r.x2 - r.x1,
        dz = r.z2 - r.z1;
      ROADS.forEach((s) => {
        const sx = s.x2 - s.x1,
          sz = s.z2 - s.z1,
          den = dx * sz - dz * sx;
        if (Math.abs(den) < 0.0001) return;
        const ox = s.x1 - r.x1,
          oz = s.z1 - r.z1,
          t = (ox * sz - oz * sx) / den,
          u = (ox * dz - oz * dx) / den;
        if (t >= 0 && t <= 1 && u >= 0 && u <= 1)
          cuts.push({ x: r.x1 + dx * t, z: r.z1 + dz * t, t });
      });
      cuts.sort((a, b) => a.t - b.t);
      for (let i = 1; i < cuts.length; i++) {
        const a = add(cuts[i - 1].x, cuts[i - 1].z),
          b = add(cuts[i].x, cuts[i].z);
        if (a === b) continue;
        if (nodes[a].next.indexOf(b) < 0) {
          nodes[a].next.push(b);
          nodes[b].next.push(a);
          edges.push({ a, b, width: r.width || 18, name: r.name });
        }
      }
    });
    return { nodes, edges };
  }
}
