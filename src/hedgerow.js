// Hedgerow planting (ported from the V2 prototype): leafy crowns break the bank's silhouette, and cutout
// sprays of bramble, grasses, foxgloves and cow parsley add detail near the car. Scenery only: the solid
// bank stays the collision surface.
import * as THREE from 'three';
import { hedgeTexture } from './textures.js';
import { HEDGE } from './road.js';
import { RNG, makeNoise1D } from './rng.js';
let atlas;
function plantAtlas() {
  if (atlas) return atlas;
  const c = document.createElement('canvas');
  c.width = c.height = 1024;
  const ctx = c.getContext('2d');
  const rng = new RNG(9407);
  function leaf(x, y, angle, w, h, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(w, -h * 0.53, 0, -h);
    ctx.quadraticCurveTo(-w, -h * 0.47, 0, 0);
    ctx.fill();
    ctx.restore();
  }
  function stem(x, y, tx, ty, width, color) {
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x, ty + (y - ty) * 0.5, tx, ty);
    ctx.stroke();
  }
  function dot(x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let tile = 0; tile < 4; tile++) {
    ctx.save();
    ctx.translate((tile % 2) * 512 + 256, Math.floor(tile / 2) * 512 + 500);
    if (tile === 0) {
      // Bramble sprays
      for (let i = 0; i < 13; i++) {
        const a = rng.range(-0.96, 0.96),
          h = rng.range(220, 400);
        const tx = Math.sin(a) * h * 0.6,
          ty = -Math.cos(a) * h;
        stem(0, 0, tx, ty, 6, '#796541');
        for (let j = 0; j < 15; j++) {
          const f = 0.24 + 0.05 * j;
          leaf(
            tx * f * f,
            ty * f,
            a + rng.range(0.45, 1.3) * (j % 2 ? 1 : -1),
            rng.range(25, 55),
            rng.range(45, 83),
            rng.pick(['#638839', '#809d40', '#456932', '#a7b957', '#477533', '#77963e']),
          );
        }
      }
    } else {
      for (let j = 0; j < 135; j++) {
        const x = rng.range(-175, 175);
        leaf(
          x,
          0,
          rng.range(-0.5, 0.5),
          rng.range(4, 14),
          rng.range(60, tile === 1 ? 425 : 156),
          rng.pick(['#a9b74c', '#91a63d', '#5b7930', '#667c30', '#d7c871']),
        );
      }
      if (tile === 2) {
        // Rose-purple foxgloves
        for (let j = 0; j < 5; j++) {
          const x = j * 67 - 140,
            tip = rng.range(-455, -250),
            lean = rng.range(-33, 33);
          stem(x, 0, x + lean, tip, 6, '#889e43');
          for (let k = 0; k < 14; k++) {
            const y = tip + k * 10;
            const xx = x + lean * (y / tip) ** 2 + (k % 2 ? -1 : 1) * (6 + k * 0.75);
            const size = 6 + k * 0.85;
            dot(xx, y, size, rng.pick(['#de75ac', '#ea8bcd', '#bf579d', '#f7afd7']));
            dot(xx, y + size * 0.55, size * 0.48, '#943c7e');
          }
        }
      } else if (tile === 3) {
        // Cow parsley with small branching umbels
        for (let j = 0; j < 8; j++) {
          const x = rng.range(-160, 160),
            y = rng.range(-385, -180);
          stem(x * 0.7, 0, x, y, 4, '#98a54e');
          for (let k = -3; k <= 3; k++) {
            const yy = y - 53 + Math.abs(k) * 6;
            stem(x, y, x + k * 17, yy, 2, '#c4c77b');
            for (let l = 0; l < 6; l++) dot(x + k * 17 + rng.range(-9, 9), yy + rng.range(-6, 6), rng.range(4, 8), '#fff9d8');
          }
        }
      }
    }
    ctx.restore();
  }
  atlas = new THREE.CanvasTexture(c);
  atlas.colorSpace = THREE.SRGBColorSpace;
  return atlas;
}

export function plantHedgerows(road, root, lowPower, bankHeight) {
  const rng = new RNG(road.seed + 841);
  const patches = makeNoise1D(road.seed + 53);
  const breeze = { value: 0 };
  const sprays = new THREE.MeshLambertMaterial({ map: plantAtlas(), alphaTest: 0.47, side: THREE.DoubleSide, vertexColors: true });
  sprays.onBeforeCompile = (shader) => {
    shader.uniforms.breeze = breeze;
    shader.vertexShader =
      'uniform float breeze;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
      #include <begin_vertex>
      float tip = fract(uv.y * 2.0);
      transformed.x += tip * tip * (.028*sin(breeze*2.3+position.z*1.3) + .043*sin(breeze*1.7+position.x*.71+position.z*.45));
    `,
      );
  };
  const clumps = new THREE.DodecahedronGeometry(1, 0);
  const shrub = new THREE.MeshLambertMaterial({ map: hedgeTexture('devon'), flatShading: true });
  const white = new THREE.Color(0xffffff);
  const color = new THREE.Color();
  const pose = new THREE.Object3D();
  const sections = [];
  const span = 48;
  for (let start = 0; start < road.village.s0; start += span) {
    const masses = [],
      pos = [],
      uv = [],
      rgb = [],
      indices = [];
    function spray(tile, s, d, y, w, h, angle, tint) {
      // Follow the bank at BOTH ends of the leafy quad. A random rotation
      // about its centre used to swing half a metre of leaves into traffic,
      // especially where the hedge pulls away into a passing place.
      const side = Math.sign(d);
      const bound = (at) => (side > 0 ? road.leftBound(at) : road.rightBound(at));
      const offset = Math.abs(d) - bound(s);
      function end(sign) {
        const half = sign * w * 0.5;
        if (Math.abs(d) < 1) return road.toWorld(s - half * Math.sin(angle), d + half * Math.cos(angle));
        const at = s + half * Math.cos(angle * 0.56);
        const out = Math.max(-0.12, offset + half * Math.sin(angle) * 0.42);
        return road.toWorld(at, side * (bound(at) + out));
      }
      const l = end(-1), r = end(1);
      const v = pos.length / 3;
      const u = (tile % 2) * 0.5,
        t = tile > 1 ? 0 : 0.5;
      pos.push(l.x, l.y + y, l.z, r.x, r.y + y, r.z, r.x, r.y + y + h, r.z, l.x, l.y + y + h, l.z);
      uv.push(u + 0.004, t + 0.004, u + 0.496, t + 0.004, u + 0.496, t + 0.496, u + 0.004, t + 0.496);
      indices.push(v, v + 1, v + 2, v, v + 2, v + 3);
      for (const mult of [0.38, 0.38, 1, 1]) rgb.push(tint * mult, tint * mult, tint * mult);
    }
    for (let i = start; i < Math.min(start + span, road.village.s0); i++) {
      for (const side of [-1, 1]) {
        const types = side > 0 ? road.tL : road.tR,
          gaps = side > 0 ? road.gapL : road.gapR;
        if (types[i] !== HEDGE || types[i + 1] !== HEDGE || gaps[i] || gaps[i + 1]) continue;
        const bound = (s) => (side > 0 ? road.leftBound(s) : road.rightBound(s));
        const edge = (s) => (side > 0 ? road.leftEdge(s) : road.rightEdge(s));
        const h = bankHeight(side, i);
        const b = bound(i);
        const cluster = patches(i / 5 + side * 63);
        if (rng.chance(lowPower ? 0.54 : 0.86)) {
          // Keep the crown behind the face even on the steep taper of a bay.
          const slope = Math.max(0, bound(i - 1) - b, bound(i + 1) - b);
          const p = road.toWorld(i, side * (b + rng.range(0.94, 1.25) + 0.5 * slope));
          masses.push({
            p,
            y: h * rng.range(0.79, 1.01),
            size: rng.range(0.44, 0.82),
            tint: rng.pick(['#648037', '#56783a', '#77933d', '#466636', '#718c3c']),
          });
        }
        for (let k = 0; k < (lowPower ? 2 : 4); k++) {
          const s = i + rng.next();
          const a = rng.range(-1.25, 1.25);
          const d = 0.65 * edge(s) + 0.35 * bound(s);
          const ht = rng.range(0.23, 0.51);
          spray(1, s, side * d, -0.014, ht * 1.55, ht, a, 1.25);
          if (cluster > -0.13 && rng.chance(0.48)) {
            const tall = cluster > 0.47;
            spray(tall ? 2 : 3, s, side * (d + 0.05), 0.01, rng.range(0.38, 0.63), tall ? rng.range(0.76, 1.37) : rng.range(0.47, 0.87), a, 1.65);
          }
          const top = k === 0;
          spray(
            0,
            s,
            side * (bound(s) + (top ? 0.41 : 0.055)),
            top ? h - 0.38 : rng.range(0.05, h * 0.79),
            rng.range(0.54, 1.05),
            rng.range(0.59, 1.14),
            a,
            top ? 1.12 : 0.84,
          );
        }
      }
      if (road.grass[i] && road.grass[i + 1] && rng.chance(0.8))
        spray(1, i + 0.45, rng.range(-0.09, 0.09), 0.044, 0.32, rng.range(0.075, 0.16), rng.range(-1, 1), 1);
    }
    const section = { mid: start + span / 2 };
    if (masses.length) {
      const m = new THREE.InstancedMesh(clumps, shrub, masses.length);
      masses.forEach(({ p, y, size, tint }, i) => {
        pose.position.set(p.x, p.y + y, p.z);
        pose.rotation.set(rng.next(), rng.next(), rng.next());
        pose.scale.set(size, size * 0.86, size * 1.25);
        pose.updateMatrix();
        m.setMatrixAt(i, pose.matrix);
        m.setColorAt(i, color.set(tint).lerp(white, 0.86).multiplyScalar(rng.range(1.07, 1.75)));
      });
      m.receiveShadow = m.castShadow = true;
      section.crown = m;
      root.add(m);
    }
    if (pos.length) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.setAttribute('color', new THREE.Float32BufferAttribute(rgb, 3));
      g.setIndex(indices);
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, sprays);
      m.receiveShadow = true;
      section.near = m;
      root.add(m);
    }
    sections.push(section);
  }
  return (dt, cam, s) => {
    breeze.value += dt;
    for (const section of sections) {
      const dist = Math.abs(s - section.mid);
      if (section.near) section.near.visible = dist < (lowPower ? 61 : 98);
      if (section.crown) section.crown.visible = dist < 210;
    }
  };
}

