import * as THREE from "../../dom-after-dark/assets/three.module.js";
/* Fixed pools avoid allocations during fights. Extra Graphic controls both splashes and decals. */
export class Effects {
  constructor(scene) {
    this.scene = scene;
    this.particles = [];
    this.decals = [];
    this.tracers = [];
    this.index = 0;
    this.decalIndex = 0;
    const geometry = new THREE.IcosahedronGeometry(0.065, 0),
      material = new THREE.MeshBasicMaterial({ color: 0xa3322b });
    for (let i = 0; i < 72; i++) {
      const root = new THREE.Mesh(geometry, material);
      root.visible = false;
      scene.add(root);
      this.particles.push({ root, life: 0, vx: 0, vy: 0, vz: 0 });
    }
    const decalGeo = new THREE.CircleGeometry(0.4, 9),
      decalMat = new THREE.MeshBasicMaterial({
        color: 0x772c23,
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
      });
    for (let i = 0; i < 24; i++) {
      const root = new THREE.Mesh(decalGeo, decalMat);
      root.rotation.x = -Math.PI / 2;
      root.visible = false;
      scene.add(root);
      this.decals.push({ root, life: 0 });
    }
    for (let i = 0; i < 18; i++) {
      const geo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(),
          new THREE.Vector3(),
        ]),
        root = new THREE.Line(
          geo,
          new THREE.LineBasicMaterial({
            color: 0xffd384,
            transparent: true,
            opacity: 0.8,
          }),
        );
      root.visible = false;
      scene.add(root);
      this.tracers.push({ root, life: 0 });
    }
  }
  blood(x, z, graphic) {
    if (!graphic) return;
    for (let i = 0; i < 9; i++) {
      const p = this.particles[this.index++ % this.particles.length];
      p.root.visible = true;
      p.root.position.set(x, 0.9 + Math.random() * 0.6, z);
      p.vx = (Math.random() - 0.5) * 5;
      p.vy = 2 + Math.random() * 3;
      p.vz = (Math.random() - 0.5) * 5;
      p.life = 0.65 + Math.random() * 0.3;
    }
    const d = this.decals[this.decalIndex++ % this.decals.length];
    d.root.position.set(x, 0.12, z);
    d.root.scale.set(0.8 + Math.random(), 0.6 + Math.random(), 1);
    d.root.rotation.z = Math.random() * 6;
    d.root.visible = true;
    d.life = 35;
  }
  shot(from, to) {
    const p = this.tracers.find((t) => t.life === 0) || this.tracers[0],
      arr = p.root.geometry.attributes.position.array;
    arr[0] = from.x;
    arr[1] = from.y;
    arr[2] = from.z;
    arr[3] = to.x;
    arr[4] = to.y;
    arr[5] = to.z;
    p.root.geometry.attributes.position.needsUpdate = true;
    p.root.geometry.computeBoundingSphere();
    p.root.visible = true;
    p.life = 0.09;
  }
  update(dt, graphic) {
    this.particles.forEach((p) => {
      if (p.life > 0) {
        p.life = Math.max(0, p.life - dt);
        p.root.position.x += p.vx * dt;
        p.root.position.z += p.vz * dt;
        p.root.position.y += p.vy * dt;
        p.vy -= 12 * dt;
        p.root.visible = p.life > 0 && graphic;
      }
    });
    this.decals.forEach((d) => {
      d.life = Math.max(0, d.life - dt);
      d.root.visible = d.life > 0 && graphic;
    });
    this.tracers.forEach((t) => {
      t.life = Math.max(0, t.life - dt);
      t.root.visible = t.life > 0;
    });
  }
}
