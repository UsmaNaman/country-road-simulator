// Scenery wildlife: small birds on the verges, crows on the telegraph wires, rabbits and pheasants.
// Purely visual: they flee from the camera and never touch the simulation, so scores are unaffected.
import * as THREE from 'three';
import { mat } from './models.js';
import { RNG } from './rng.js';

const G = {};
const geo = (k, f) => G[k] || (G[k] = f());

function makeBird(color, size = 1) {
  const g = new THREE.Group();
  const m = mat(color);
  const body = new THREE.Mesh(geo('bBody', () => new THREE.SphereGeometry(0.08, 8, 6).scale(1, 0.85, 1.6)), m);
  body.position.y = 0.1;
  const head = new THREE.Mesh(geo('bHead', () => new THREE.SphereGeometry(0.05, 8, 6)), m);
  head.position.set(0, 0.16, 0.11);
  const beak = new THREE.Mesh(geo('bBeak', () => new THREE.ConeGeometry(0.016, 0.06, 5).rotateX(Math.PI / 2)), mat('#3a3020'));
  beak.position.set(0, 0.155, 0.17);
  const tail = new THREE.Mesh(geo('bTail', () => new THREE.BoxGeometry(0.06, 0.01, 0.11)), m);
  tail.position.set(0, 0.12, -0.15);
  tail.rotation.x = -0.3;
  g.add(body, head, beak, tail);
  // wings hinge at the body's sides
  const wings = [];
  for (const sx of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(sx * 0.06, 0.13, 0);
    const w = new THREE.Mesh(geo('bWing', () => new THREE.BoxGeometry(0.16, 0.01, 0.1).translate(0.08, 0, 0)), m);
    w.scale.x = sx;
    pivot.add(w);
    pivot.rotation.z = sx * -1.2; // folded
    g.add(pivot);
    wings.push(pivot);
  }
  g.scale.setScalar(size);
  return { g, wings, head };
}

function makeRabbit() {
  const g = new THREE.Group();
  const fur = mat('#8a7158');
  const body = new THREE.Mesh(geo('rBody', () => new THREE.SphereGeometry(0.13, 10, 8).scale(1, 0.95, 1.35)), fur);
  body.position.y = 0.13;
  const head = new THREE.Mesh(geo('rHead', () => new THREE.SphereGeometry(0.075, 8, 6).scale(1, 1, 1.2)), fur);
  head.position.set(0, 0.24, 0.15);
  const tail = new THREE.Mesh(geo('rTail', () => new THREE.SphereGeometry(0.04, 6, 4)), mat('#f2efe6'));
  tail.position.set(0, 0.16, -0.18);
  g.add(body, head, tail);
  for (const x of [-0.03, 0.03]) {
    const ear = new THREE.Mesh(geo('rEar', () => new THREE.CapsuleGeometry(0.018, 0.12, 3, 6)), fur);
    ear.position.set(x, 0.35, 0.12);
    ear.rotation.x = -0.35;
    g.add(ear);
  }
  return { g, head };
}

function makePheasant() {
  const g = new THREE.Group();
  const copper = mat('#a5552a');
  const body = new THREE.Mesh(geo('pBody', () => new THREE.SphereGeometry(0.16, 10, 8).scale(0.85, 0.85, 1.45)), copper);
  body.position.y = 0.32;
  const neck = new THREE.Mesh(geo('pNeck', () => new THREE.CylinderGeometry(0.045, 0.06, 0.18, 6)), mat('#1f4a3a'));
  neck.position.set(0, 0.45, 0.17);
  neck.rotation.x = 0.5;
  const head = new THREE.Mesh(geo('pHead', () => new THREE.SphereGeometry(0.055, 8, 6)), mat('#1f4a3a'));
  head.position.set(0, 0.54, 0.23);
  const wattle = new THREE.Mesh(geo('pWattle', () => new THREE.SphereGeometry(0.03, 6, 4)), mat('#c42020'));
  wattle.position.set(0, 0.54, 0.26);
  const collar = new THREE.Mesh(geo('pCollar', () => new THREE.TorusGeometry(0.05, 0.012, 4, 10).rotateX(Math.PI / 2)), mat('#f0f0f0'));
  collar.position.set(0, 0.43, 0.15);
  const tail = new THREE.Mesh(geo('pTail', () => new THREE.BoxGeometry(0.05, 0.02, 0.5).translate(0, 0, -0.25)), mat('#8a6a40'));
  tail.position.set(0, 0.36, -0.18);
  tail.rotation.x = -0.25;
  g.add(body, neck, head, wattle, collar, tail);
  const legs = [];
  for (const x of [-0.05, 0.05]) {
    const pivot = new THREE.Group();
    pivot.position.set(x, 0.24, 0.02);
    const leg = new THREE.Mesh(geo('pLeg', () => new THREE.CylinderGeometry(0.01, 0.01, 0.24, 4).translate(0, -0.12, 0)), mat('#8a7a60'));
    pivot.add(leg);
    g.add(pivot);
    legs.push(pivot);
  }
  return { g, legs, head };
}

// road: the Road; perches: [x, y, z] points on the wires; ground(x, z): terrain height
export function buildWildlife(road, region, root, perches, ground) {
  const rng = new RNG(road.seed + 4242); // own stream so the rest of the scenery stays put
  const tmp = {};
  const critters = [];
  const events = [];
  const endS = road.village ? road.village.s0 - 20 : road.length - 60;
  const dirAt = (s, d0, d1) => {
    road.toWorld(s, d0, tmp);
    const a = new THREE.Vector3(tmp.x, 0, tmp.z);
    road.toWorld(s, d1, tmp);
    return new THREE.Vector3(tmp.x, 0, tmp.z).sub(a).normalize();
  };
  const place = (c, x, y, z, yaw) => {
    c.g.position.set(x, y, z);
    c.g.rotation.y = yaw;
    c.home = new THREE.Vector3(x, y, z);
    c.yaw = yaw;
    c.state = 0;
    c.t = rng.range(0, 10);
    root.add(c.g);
    critters.push(c);
  };
  const yawOf = (v) => Math.atan2(v.x, v.z);

  const small = region.id === 'scotland' ? ['#6a5a48', '#5a5048'] : ['#7a5a3a', '#6b5440', '#8a6a48', '#59606a'];
  for (let s = 40; s < endS; s += rng.range(70, 140)) {
    const i = Math.round(s);
    const side = rng.chance(0.5) ? 1 : -1;
    const w = side > 0 ? road.wL[i] : road.wR[i];
    const b = side > 0 ? road.bL[i] : road.bR[i];
    // a little flock pecking on the verge
    if (rng.chance(0.6)) {
      const n = rng.int(3, 6);
      const col = rng.pick(small);
      const away = dirAt(s, 0, side);
      for (let k = 0; k < n; k++) {
        const ss = s + rng.range(-2, 2);
        const d = side * rng.range(Math.max(w, b - 0.9), b + 0.2);
        road.toWorld(ss, d, tmp);
        const c = makeBird(col, rng.range(0.9, 1.1));
        c.kind = 'bird';
        c.trigger = 13;
        c.dir = away.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), rng.range(-0.8, 0.8));
        c.speed = rng.range(0.8, 1.2);
        place(c, tmp.x, tmp.y + 0.02, tmp.z, rng.range(0, Math.PI * 2));
      }
    }
    // rabbits on the verge, or just over it in the field
    if (rng.chance(region.id === 'scotland' ? 0.2 : 0.4)) {
      const n = rng.chance(0.3) ? 2 : 1;
      const away = dirAt(s, 0, side);
      for (let k = 0; k < n; k++) {
        const ss = s + rng.range(8, 14) + k * 1.5;
        const ii = Math.round(ss);
        const bb = side > 0 ? road.bL[ii] : road.bR[ii];
        const ww = side > 0 ? road.wL[ii] : road.wR[ii];
        road.toWorld(ss, side * rng.range(Math.min(ww + 0.3, bb), bb), tmp);
        const c = makeRabbit();
        c.kind = 'rabbit';
        c.trigger = 11;
        c.dir = away.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), rng.range(-0.5, 0.5));
        place(c, tmp.x, tmp.y, tmp.z, yawOf(c.dir) + Math.PI + rng.range(-1, 1));
      }
    }
  }
  // pheasants that dash across the lane ahead of you
  const nP = region.id === 'england' ? 4 : region.id === 'wales' ? 2 : 1;
  for (let k = 0; k < nP; k++) {
    const s = rng.range(120, endS - 40);
    const i = Math.round(s);
    const side = rng.chance(0.5) ? 1 : -1;
    const b = side > 0 ? road.bL[i] : road.bR[i];
    const bo = side > 0 ? road.bR[i] : road.bL[i];
    road.toWorld(s, side * (b - 0.2), tmp);
    const c = makePheasant();
    c.kind = 'pheasant';
    c.trigger = 26;
    c.dir = dirAt(s, side, -side);
    c.run = b + bo + 0.6; // across the whole lane, verge to verge
    place(c, tmp.x, tmp.y, tmp.z, yawOf(c.dir));
  }
  // crows sitting on the wires
  for (const [x, y, z] of perches) {
    if (!rng.chance(0.4)) continue;
    const n = rng.int(1, 3);
    for (let k = 0; k < n; k++) {
      const c = makeBird('#18181c', 1.6);
      c.kind = 'crow';
      c.trigger = 20;
      c.dir = new THREE.Vector3(rng.range(-1, 1), 0, rng.range(-1, 1)).normalize();
      c.speed = rng.range(0.8, 1.1);
      place(c, x + k * 0.35, y - 0.02, z, rng.range(0, Math.PI * 2));
    }
  }

  const up = new THREE.Vector3();
  const update = (dt, cam) => {
    for (const c of critters) {
      c.t += dt;
      const dist = cam.position.distanceTo(c.g.position);
      if (c.state === 0) {
        // idle: birds peck, rabbits twitch, pheasants look about
        if (c.head) c.head.position.y += Math.sin(c.t * (c.kind === 'rabbit' ? 2 : 6)) * 0.0008;
        if (dist < c.trigger) {
          c.state = 1;
          c.t = 0;
          if (!events.includes(c.kind)) events.push(c.kind);
        }
        continue;
      }
      if (c.state === 1) {
        const t = c.t;
        if (c.kind === 'bird' || c.kind === 'crow') {
          const v = c.speed * (c.kind === 'crow' ? 0.8 : 1);
          up.copy(c.dir).multiplyScalar((4 * t + 2 * t * t) * v);
          up.y = (2.4 * t + 1.1 * t * t) * v;
          c.g.position.copy(c.home).add(up);
          c.g.rotation.y = yawOf(c.dir);
          const flap = Math.sin(t * (c.kind === 'crow' ? 22 : 40)) * 0.9;
          c.wings[0].rotation.z = flap;
          c.wings[1].rotation.z = -flap;
          if (t > 4) {
            c.g.visible = false;
            c.state = 2;
          }
        } else if (c.kind === 'rabbit') {
          const tt = Math.min(t, 1.4);
          const p = c.home.clone().addScaledVector(c.dir, tt * 3.2);
          p.y = ground(p.x, p.z) + (t < 1.4 ? Math.abs(Math.sin(t * 9)) * 0.22 : 0);
          c.g.position.copy(p);
          c.g.rotation.y = yawOf(c.dir);
          if (t > 1.4) c.state = 2;
        } else {
          // pheasant: a quick scuttle across, then stops on the far side
          const tt = Math.min(t, c.run / 3.4);
          const p = c.home.clone().addScaledVector(c.dir, tt * 3.4);
          p.y = c.home.y;
          c.g.position.copy(p);
          const step = t < c.run / 3.4 ? Math.sin(t * 24) * 0.6 : 0;
          c.legs[0].rotation.x = step;
          c.legs[1].rotation.x = -step;
          if (t > c.run / 3.4 + 0.5) c.state = 2;
        }
        continue;
      }
      // gone or settled: come back once you're well clear, so replays and the attract mode see them again
      if (dist > 90 && c.t > 20) {
        c.state = 0;
        c.t = 0;
        c.g.visible = true;
        c.g.position.copy(c.home);
        c.g.rotation.y = c.yaw;
        if (c.wings) c.wings.forEach((w, k) => (w.rotation.z = k ? -1.2 : 1.2)); // folded, as built
      }
    }
  };
  return { update, events, count: critters.length };
}
