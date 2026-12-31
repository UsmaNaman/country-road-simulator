// Renders a Sim with Three.js: scenery, models, cameras, rear-view mirror, particles,
// and routes simulation events to the HUD and audio.
import * as THREE from 'three';
import { Sim, autopilot } from './sim.js';
import { buildWorld } from './world.js';
import { makeModel, makeCar, makeTractor, setDusk, setRain } from './models.js';
import { emojiTexture, blobTexture, puffTexture } from './textures.js';
import { clamp, lerp, smoothstep } from './rng.js';

const STEP = 1 / 60;
const CAMS = ['chase', 'cab', 'high'];

const lerpAngle = (a, b, t) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * t;

class Particles {
  constructor(scene, max = 500) {
    this.max = max;
    this.pos = new Float32Array(max * 3);
    this.col = new Float32Array(max * 3);
    this.vel = new Float32Array(max * 3);
    this.life = new Float32Array(max);
    this.grav = new Float32Array(max);
    this.next = 0;
    for (let i = 0; i < max; i++) this.pos[i * 3 + 1] = -1e5;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    this.geo = g;
    this.points = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.3, map: puffTexture(), vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false }));
    this.points.frustumCulled = false;
    scene.add(this.points);
    this.c = new THREE.Color();
  }
  emit(p, n, color, { spread = 1, up = 2, life = 1, gravity = 9.8, size = 1 } = {}) {
    this.c.set(color);
    for (let k = 0; k < n; k++) {
      const i = this.next;
      this.next = (this.next + 1) % this.max;
      this.pos[i * 3] = p.x + (Math.random() - 0.5) * size;
      this.pos[i * 3 + 1] = p.y + Math.random() * 0.4;
      this.pos[i * 3 + 2] = p.z + (Math.random() - 0.5) * size;
      this.vel[i * 3] = (Math.random() - 0.5) * spread * 2;
      this.vel[i * 3 + 1] = up * (0.5 + Math.random());
      this.vel[i * 3 + 2] = (Math.random() - 0.5) * spread * 2;
      const shade = 0.8 + Math.random() * 0.4;
      this.col[i * 3] = this.c.r * shade;
      this.col[i * 3 + 1] = this.c.g * shade;
      this.col[i * 3 + 2] = this.c.b * shade;
      this.life[i] = life * (0.6 + Math.random() * 0.6);
      this.grav[i] = gravity;
    }
  }
  update(dt) {
    for (let i = 0; i < this.max; i++) {
      if (this.life[i] <= 0) continue;
      this.life[i] -= dt;
      if (this.life[i] <= 0) {
        this.pos[i * 3 + 1] = -1e5;
        continue;
      }
      this.vel[i * 3 + 1] -= this.grav[i] * dt;
      this.pos[i * 3] += this.vel[i * 3] * dt;
      this.pos[i * 3 + 1] += this.vel[i * 3 + 1] * dt;
      this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.color.needsUpdate = true;
  }
}

// Phones and tablets skip the shadow pass, so everything that moves gets a soft dark patch underneath instead.
const blobGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
let blobMat;
function addBlob(m, len, wid) {
  blobMat ??= new THREE.MeshBasicMaterial({ map: blobTexture(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  const b = new THREE.Mesh(blobGeo, blobMat);
  b.scale.set(wid + 0.5, 1, len + 0.5);
  b.position.y = 0.04;
  m.add(b);
}

// What the glossy paint, glass and water reflect: this region's sky gradient over its ground colour,
// with a bright sun spot, blurred once into an environment map (no image file to download).
function skyEnvironment(renderer, S) {
  const env = new THREE.Scene();
  const g = new THREE.SphereGeometry(1, 32, 16);
  const top = new THREE.Color(S.top), bottom = new THREE.Color(S.bottom), ground = new THREE.Color(S.hemiGround);
  const p = g.attributes.position, c = new THREE.Color(), cols = [];
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i);
    if (y >= 0) c.copy(bottom).lerp(top, Math.sqrt(y));
    else c.copy(ground);
    cols.push(c.r * 0.25, c.g * 0.25, c.b * 0.25); // dimmed: the hemisphere light already supplies the sky's fill
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  const skyM = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide });
  const sunG = new THREE.SphereGeometry(0.1, 12, 8);
  const sunM = new THREE.MeshBasicMaterial({ color: new THREE.Color(S.sun).multiplyScalar(8) });
  const sun = new THREE.Mesh(sunG, sunM);
  sun.position.set(...S.sunDir).normalize().multiplyScalar(0.85);
  env.add(new THREE.Mesh(g, skyM), sun);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromScene(env, 0.03);
  pmrem.dispose();
  for (const d of [g, skyM, sunG, sunM]) d.dispose();
  return rt;
}

export class Game {
  constructor({ renderer, regionId, vehicleId, colour, audio = null, hud = null, attract = false, autopilot: auto = false, seed, onOver, forceEncounter = null, dusk = false }) {
    this.renderer = renderer;
    this.audio = audio;
    this.hud = hud;
    this.attract = attract;
    this.arrived = false;
    this.auto = auto || attract;
    this.onOver = onOver;
    this.sim = new Sim({ regionId, vehicleId, seed, forceEncounter });
    const base = this.sim.region;
    this.region = dusk ? { ...base, sky: { ...base.sky, ...base.dusk }, atDusk: true } : base;
    setDusk(dusk);
    setRain(this.region.weather === 'drizzle');
    this.blobs = !renderer.shadowMap.enabled;
    this.road = this.sim.road;
    this.time = 0;
    this.acc = 0;
    this.shake = 0;
    this.camIndex = 0;
    this.mirrorOn = !attract;
    this.labels = new Map();

    const S = this.region.sky;
    const scene = (this.scene = new THREE.Scene());
    scene.fog = new THREE.Fog(S.fog, S.fogNear, S.fogFar);
    scene.background = new THREE.Color(S.fog);
    this.envRT = skyEnvironment(renderer, S);
    scene.environment = this.envRT.texture;
    this.hemi = new THREE.HemisphereLight(S.hemiSky, S.hemiGround, S.hemiI);
    scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight(S.sun, S.sunI);
    this.sunDir = new THREE.Vector3(...S.sunDir).normalize();
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    const sc = this.sun.shadow.camera;
    sc.left = -42;
    sc.right = 42;
    sc.top = 42;
    sc.bottom = -42;
    sc.near = 1;
    sc.far = 320;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.04;
    scene.add(this.sun, this.sun.target);

    this.world = buildWorld(this.road, this.region, scene);

    const v = this.sim.vehicle;
    this.playerMesh = v.model === 'tractor' ? makeTractor(colour || v.colors[0]) : makeCar(v.model, colour || v.colors[0]);
    this.playerMesh.rotation.order = 'YXZ';
    // for the dashboard drawn over the cab view (instruments.js); driverX is set in resize()
    this.colour = colour || v.colors[0];
    if (this.blobs) addBlob(this.playerMesh, this.player.len, this.player.wid);
    if (dusk) {
      // dipped headlights: one beam from the front of the car, no shadows (cheap)
      const beam = new THREE.SpotLight('#fff1d6', 120, 70, 0.5, 0.6, 1.5);
      beam.position.set(0, 0.8, this.player.len / 2);
      beam.target.position.set(0, 0, this.player.len / 2 + 20);
      this.playerMesh.add(beam, beam.target);
    }
    scene.add(this.playerMesh);
    this.meshes = new Map();
    this.particles = new Particles(scene);

    this.camera = new THREE.PerspectiveCamera(60, 1, 0.1, 9000);
    this.cam = { s: this.sim.player.s - 8, d: this.sim.player.d, look: new THREE.Vector3(), pos: new THREE.Vector3() };
    this.attractT = 0;

    // rear-view mirror: rendered to a texture and drawn in a HUD overlay, flipped like a real mirror
    this.mirrorRT = new THREE.WebGLRenderTarget(640, 160);
    this.mirrorRT.texture.colorSpace = THREE.SRGBColorSpace;
    this.mirrorCam = new THREE.PerspectiveCamera(42, 4, 0.3, 600);
    this.hudScene = new THREE.Scene();
    this.hudCam = new THREE.OrthographicCamera(0, 1, 1, 0, -1, 1);
    const mtex = this.mirrorRT.texture;
    mtex.wrapS = THREE.RepeatWrapping;
    mtex.repeat.x = -1;
    this.mirrorFrame = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: '#141414' }));
    this.mirrorGlass = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: mtex }));
    this.mirrorGlass.position.z = 0.1;
    this.hudScene.add(this.mirrorFrame, this.mirrorGlass);
    // the driver's door mirror: the right-hand part of the same rear view, framed by the dashboard canvas
    const doorGeo = new THREE.PlaneGeometry(1, 1);
    const uv = doorGeo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setX(i, 0.65 + 0.35 * uv.getX(i));
    this.doorGlass = new THREE.Mesh(doorGeo, new THREE.MeshBasicMaterial({ map: mtex }));
    this.doorGlass.visible = false;
    this.hudScene.add(this.doorGlass);

    this.sim.on((t, p) => this.onEvent(t, p));
    this.resize();
    this.syncAll(0);
    this.snapCamera();
  }

  get player() {
    return this.sim.player;
  }

  resize() {
    const r = this.renderer;
    const w = r.domElement.clientWidth || window.innerWidth;
    const h = r.domElement.clientHeight || window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.fov = w < h ? 75 : 60;
    // In the driver's seat the wheel and the straight-ahead line sit right of centre, as in a right-hand-drive car;
    // the projection shifts with them so steering still aims along the car's heading. The tractor has a central seat.
    const rhd = !this.attract && !this.arrived && CAMS[this.camIndex] === 'cab' && this.sim.vehicle.id !== 'tractor';
    this.driverX = rhd && w > h ? 0.5 + Math.min(0.13, (h / w) * 0.2) : 0.5; // an upright phone keeps the wheel centred
    if (rhd) this.camera.setViewOffset(w, h, (0.5 - this.driverX) * w, 0, w, h);
    else this.camera.clearViewOffset();
    this.camera.updateProjectionMatrix();
    this.hudCam.left = 0;
    this.hudCam.right = w;
    this.hudCam.top = h;
    this.hudCam.bottom = 0;
    this.hudCam.updateProjectionMatrix();
    // phones on their side: a smaller mirror, kept clear of the panels in the top corners (see style.css)
    const shortLandscape = h < 500 && w > h;
    const mw = shortLandscape ? w * 0.28 : Math.min(380, w * 0.42);
    const mh = mw / 4;
    // upright phones: below the score and route panels, which meet the pause button across the top (--mirror-end in style.css)
    const top = !shortLandscape && w <= 700 ? 104 : 10;
    this.mirrorFrame.scale.set(mw + 10, mh + 10, 1);
    this.mirrorFrame.position.set(w / 2, h - top - mh / 2, 0);
    this.mirrorGlass.scale.set(mw, mh, 1);
    this.mirrorGlass.position.set(w / 2, h - top - mh / 2, 0.1);
    this.mirrorRect = { w: mw, h: mh, top };
    const dw = Math.min(170, w * 0.14),
      dh = dw / 1.4;
    this.doorMirrorRect = { x: w - dw - 22, y: h * 0.62 - dh / 2, w: dw, h: dh }; // low, by the window sill
    this.doorGlass.scale.set(dw, dh, 1);
    this.doorGlass.position.set(w - dw / 2 - 22, h * 0.38, 0.1); // HUD y runs upwards
    this.doorGlass.visible = rhd; // only from the driver's seat of a car
  }

  // ------------------------------------------------------------------

  onEvent(type, p) {
    const hud = this.hud;
    const au = this.audio;
    const near = (e) => Math.max(0, 1 - Math.abs(e.s - this.player.s) / 40);
    switch (type) {
      case 'spawn':
        this.addMesh(p);
        break;
      case 'despawn':
        this.removeMesh(p);
        break;
      case 'points':
        hud?.points(p.pts, p.label, p.detail);
        au?.chime(p.pts > 0);
        break;
      case 'toast':
        hud?.toast(p.text, p.kind);
        break;
      case 'horn':
        au?.horn(this.sim.vehicle.id);
        break;
      case 'baa':
        au?.baa(near(p));
        break;
      case 'moo':
        au?.moo(near(p));
        break;
      case 'neigh':
        au?.neigh(near(p));
        break;
      case 'crash':
        au?.crash(Math.min(1, p.closing / 6));
        this.shake = Math.max(this.shake, Math.min(1, p.closing / 4));
        break;
      case 'impact':
        au?.thud(Math.min(1, p.strength / 5));
        this.shake = Math.max(this.shake, Math.min(0.8, p.strength / 5));
        break;
      case 'scrape': {
        const side = p.side === 'left' ? 1 : -1;
        const w = this.road.toWorld(this.player.s, this.player.d + side * this.player.wid * 0.5);
        this.particles.emit(w, 10, p.type === 0 ? '#3f6b2a' : '#8a8478', { spread: 1.2, up: 1.5, life: 0.9 });
        break;
      }
      case 'bump':
        au?.bump(p.strength);
        this.shake = Math.max(this.shake, p.strength * 0.5);
        break;
      case 'splash': {
        au?.splash(Math.min(1, p.speed / 8));
        const w = this.road.toWorld(this.player.s, this.player.d);
        this.particles.emit(w, 40 + p.speed * 12, '#cfe3ea', { spread: 1 + p.speed * 0.4, up: 2 + p.speed * 0.5, life: 1.2, size: 2 });
        break;
      }
      case 'rattle':
        au?.rattle(p.speed);
        this.shake = Math.max(this.shake, 0.25);
        break;
      case 'waveRequest':
        hud?.prompt(p.prompt);
        break;
      case 'waveDone':
      case 'waveExpired':
        hud?.prompt(null);
        break;
      case 'playerWave':
        hud?.wave();
        au?.whoosh();
        break;
      case 'npcYield':
        hud?.toast(`The ${p.name} pulls into a passing place for you`, 'info');
        break;
      case 'npcHold':
        hud?.toast(`The ${p.name} stops and waits for you`, 'info');
        break;
      case 'npcPullOver':
        hud?.toast(`The ${p.name} pulls over to let you by`, 'info');
        break;
      case 'npcReverse':
        hud?.toast(`The ${p.name} backs up to a passing place for you`, 'info');
        break;
      case 'standoff':
        hud?.toast('Stand-off! Someone has to give way…', 'warn');
        au?.chime(false);
        break;
      case 'finish':
        // the arrival: the car rolls to a stop, the camera swings round to the pub, the locals wave
        this.arrived = true;
        this.arriveT = 0;
        this.arriveDecel = Math.max(4, (this.player.v * this.player.v) / 20); // stop within about 10 m
        this.world.village.arrived = true;
        this.resize(); // the arrival shot is a normal, centred view
        this.onOver?.(type, p, this.sim);
        break;
      case 'fail':
        this.onOver?.(type, p, this.sim);
        break;
    }
  }

  addMesh(e) {
    const m = makeModel(e, this.region);
    m.rotation.order = 'YXZ';
    if (this.blobs) addBlob(m, e.len, e.wid);
    this.scene.add(m);
    this.meshes.set(e, m);
    this.syncEntity(e, m, 0);
  }

  removeMesh(e) {
    const m = this.meshes.get(e);
    if (m) this.scene.remove(m);
    this.meshes.delete(e);
  }

  // a floating emoji above someone's head: 👋 for a wave, 💢 when cross
  badge(e, m) {
    let sp = m.userData.badge;
    const want = e.waveT > 0 ? '👋' : e.shout > 0 ? '💢' : null;
    if (!want) {
      if (sp) sp.visible = false;
      return;
    }
    if (!sp) {
      sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: emojiTexture(want), fog: false }));
      sp.scale.setScalar(0.9);
      sp.renderOrder = 10;
      m.add(sp);
      m.userData.badge = sp;
    }
    if (sp.userData.emoji !== want) {
      sp.material.map = emojiTexture(want);
      sp.userData.emoji = want;
    }
    const h = e.kind === 'npc' ? (e.type === 'tractor' || e.type === 'tractorTrailer' || e.type === 'motorhome' ? 3.8 : e.type === 'horse' ? 3.2 : 2.6) : e.kind === 'cow' ? 2.3 : 2.4;
    sp.position.set(0, h + Math.sin(this.time * 6) * 0.08, 0);
    sp.visible = true;
  }

  syncEntity(e, m, dt) {
    const road = this.road;
    const w = road.toWorld(e.s, e.d);
    let y = w.y;
    const offL = e.d - road.leftEdge(e.s);
    const offR = -road.rightEdge(e.s) - e.d;
    if (offL > 0.1 || offR > 0.1) {
      const beyond = Math.max(e.d - road.leftBound(e.s), -road.rightBound(e.s) - e.d);
      y = beyond > 0.6 ? Math.max(this.world.terrainHeight(w.x, w.z), y - 0.6) : y + 0.05;
    }
    m.position.set(w.x, y, w.z);
    m.rotation.y = w.theta + e.ang;
    if (e.kind === 'npc') m.rotation.x = -Math.atan(road.grade(e.s) * Math.cos(e.ang));
    m.userData.animate?.(e, dt, this.time);
    this.badge(e, m);
  }

  syncPlayer(dt) {
    const p = this.player;
    const w = this.road.toWorld(p.s, p.d);
    const m = this.playerMesh;
    let bump = 0;
    if (p.onVerge) bump += Math.sin(this.time * 31) * 0.012 * Math.min(1, Math.abs(p.v) / 4);
    m.position.set(w.x, w.y + bump, w.z);
    m.rotation.y = w.theta + p.ang;
    const pitch = -Math.atan(this.road.grade(p.s) * Math.cos(p.ang)) + clamp(p.longAcc * 0.006, -0.04, 0.04);
    m.rotation.x += (pitch - m.rotation.x) * Math.min(1, dt * 8);
    const roll = clamp(-p.latAcc * 0.01, -0.06, 0.06);
    m.rotation.z += (roll - m.rotation.z) * Math.min(1, dt * 6);
    m.userData.animate?.({ v: p.v, flashT: 0, anim: 0 }, dt, this.time);
    this.playerWorld = w;
  }

  syncAll(dt) {
    this.syncPlayer(dt);
    for (const [e, m] of this.meshes) this.syncEntity(e, m, dt);
  }

  // ------------------------------------------------------------------

  cycleCamera() {
    this.camIndex = (this.camIndex + 1) % CAMS.length;
    this.resize(); // the driver's view is offset to the right-hand seat
    this.snapCamera();
    return CAMS[this.camIndex];
  }

  snapCamera() {
    this.cam.s = this.player.s - 8;
    this.cam.d = this.player.d;
    this.updateCamera(1, true);
  }

  updateCamera(dt, snap = false) {
    const p = this.player;
    const road = this.road;
    const v = this.sim.vehicle;
    const pw = road.toWorld(p.s, p.d);
    const heading = pw.theta + p.ang;
    const fx = Math.sin(heading);
    const fz = Math.cos(heading);
    const mode = this.attract ? this.attractMode() : CAMS[this.camIndex];
    const k = snap ? 1 : 1 - Math.exp(-dt * 5);
    const pos = new THREE.Vector3();
    const look = new THREE.Vector3();
    if (mode === 'cab') {
      // right-hand drive: the driver sits on the right
      const rx = -fz;
      const rz = fx;
      const seatY = v.id === 'tractor' ? 2.55 : v.height * 0.82;
      pos.set(pw.x + rx * v.width * 0.22 + fx * (v.id === 'tractor' ? -0.6 : 0.05), pw.y + seatY, pw.z + rz * v.width * 0.22 + fz * (v.id === 'tractor' ? -0.6 : 0.05));
      // the driver's head: thrown out of bends and jogged by the road surface, more so at speed
      const sp = Math.min(1, Math.abs(p.v) / 15); // full effect from about 35 mph
      const bump = (Math.sin(p.s * 1.1) + Math.sin(p.s * 1.9 + 1.3) + 0.5 * Math.sin(p.s * 4.3)) / 2.5;
      this.headBob = snap ? 0 : lerp(this.headBob || 0, bump * 0.05 * sp, 1 - Math.exp(-dt * 10));
      this.headLean = snap ? 0 : lerp(this.headLean || 0, clamp(p.latAcc * 0.012, -0.09, 0.09), 1 - Math.exp(-dt * 4));
      pos.x += rx * this.headLean;
      pos.z += rz * this.headLean;
      pos.y += this.headBob;
      look.set(pos.x + fx * 20, pos.y - 1.2, pos.z + fz * 20);
      this.cam.pos.copy(pos);
      this.cam.look.copy(look);
    } else {
      // chase cams live in road coordinates so they follow the lane and never sink into a hedge
      const dist = mode === 'high' ? 13 : 5 + v.length * 0.5;
      const height = mode === 'high' ? 11 : v.height + 1.55 + (v.id === 'tractor' ? 0.6 : 0);
      const targetS = p.s - dist * Math.cos(p.ang);
      this.cam.s = snap ? targetS : lerp(this.cam.s, targetS, 1 - Math.exp(-dt * 6));
      const lim = 0.4;
      const targetD = clamp(p.d - Math.sin(p.ang) * dist * 0.6, -road.rightBound(this.cam.s) + lim, road.leftBound(this.cam.s) - lim);
      this.cam.d = snap ? targetD : lerp(this.cam.d, targetD, 1 - Math.exp(-dt * 4));
      const cw = road.toWorld(this.cam.s, this.cam.d);
      pos.set(cw.x, Math.max(cw.y, pw.y) + height, cw.z);
      const ahead = mode === 'high' ? 6 : 7;
      look.set(pw.x + fx * ahead, pw.y + (mode === 'high' ? 0 : v.height * 0.55), pw.z + fz * ahead);
      if (mode === 'orbit') {
        const a = this.time * 0.12;
        pos.set(pw.x + Math.cos(a) * 11, pw.y + 4.5, pw.z + Math.sin(a) * 11);
        look.set(pw.x, pw.y + 1, pw.z);
      }
      this.cam.pos.lerp(pos, snap ? 1 : k);
      this.cam.look.lerp(look, snap ? 1 : 1 - Math.exp(-dt * 8));
    }
    if (this.arrived) {
      // swing round the right of the car (away from the pub) to end ahead of it, looking back at car and pub
      this.arriveT += dt;
      const e = smoothstep(0, 3, this.arriveT);
      const phi = e * 2.9; // 0: behind the car, 2.9: ahead and a little to the right
      const r = lerp(5 + v.length * 0.5, 9.3, e);
      const at = road.toWorld(p.s - r * Math.cos(phi), p.d - r * Math.sin(phi));
      const aim = road.toWorld(p.s + 2 * e, p.d + 4 * e);
      this.cam.pos.set(at.x, Math.max(at.y, pw.y) + lerp(v.height + 1.55, 2.4, e), at.z);
      this.cam.look.set(aim.x, aim.y + lerp(v.height * 0.55, 1.6, e), aim.z);
    }
    this.camera.position.copy(this.cam.pos);
    if (this.shake > 0.01) {
      const s = this.shake * 0.08;
      this.camera.position.x += (Math.random() - 0.5) * s;
      this.camera.position.y += (Math.random() - 0.5) * s;
      this.camera.position.z += (Math.random() - 0.5) * s;
    }
    this.camera.lookAt(this.cam.look);
    if (mode === 'cab' && !this.arrived) this.camera.rotateZ(clamp(-p.latAcc * 0.003, -0.025, 0.025)); // head tilts into the lean
    if (mode === 'chase') {
      // a gentle roll: leans out of bends and sways a touch at speed
      const sp = Math.min(1, Math.abs(p.v) / v.maxSpeed);
      const roll = snap ? 0 : clamp(-p.latAcc * 0.004, -0.03, 0.03) + Math.sin(this.time * 1.7) * 0.004 * sp;
      this.camRoll = lerp(this.camRoll || 0, roll, snap ? 1 : 1 - Math.exp(-dt * 3));
      this.camera.rotateZ(this.camRoll);
    }

    // the sun's shadow box follows the player
    this.sun.position.set(pw.x + this.sunDir.x * 150, pw.y + this.sunDir.y * 150, pw.z + this.sunDir.z * 150);
    this.sun.target.position.set(pw.x + fx * 12, pw.y, pw.z + fz * 12);

    // mirror camera: from the roof, looking back
    const mh = v.height + 0.25;
    this.mirrorCam.position.set(pw.x - fx * (v.length * 0.2), pw.y + mh, pw.z - fz * (v.length * 0.2));
    this.mirrorCam.lookAt(pw.x - fx * 30, pw.y + mh - 1.2, pw.z - fz * 30);
  }

  attractMode() {
    // slow cinematic: alternate chase and orbit shots
    return Math.floor(this.time / 14) % 3 === 2 ? 'orbit' : 'chase';
  }

  // ------------------------------------------------------------------

  update(dt, input) {
    dt = Math.min(dt, 0.1);
    this.time += dt;
    const sim = this.sim;
    if (!sim.over) {
      this.acc += dt;
      let first = true;
      while (this.acc >= STEP) {
        const inp = this.auto ? autopilot(sim) : { ...input };
        if (!first) {
          inp.horn = false;
          inp.wave = false;
        }
        sim.step(STEP, inp);
        first = false;
        this.acc -= STEP;
        if (sim.over) break;
      }
    }
    if (this.arrived && this.player.v > 0) {
      // the run is scored; just let the car roll gently to a stop instead of freezing
      const p = this.player;
      p.v = Math.max(0, p.v - this.arriveDecel * dt);
      p.s = Math.min(p.s + p.v * dt, this.road.length - 8);
    }
    this.syncAll(dt);
    this.shake = Math.max(0, this.shake - dt * 2.5);
    this.updateCamera(dt);
    this.world.update(dt, this.camera, this.player.s);
    // a poorly car starts to smoke
    if (sim.health < 35 && Math.random() < dt * (40 - sim.health) * 0.15) {
      const w = this.road.toWorld(this.player.s + this.player.len * 0.35, this.player.d);
      w.y += 1;
      this.particles.emit(w, 1, sim.health < 15 ? '#333333' : '#9a9a9a', { spread: 0.3, up: 0.8, life: 2.2, gravity: -0.6, size: 0.4 });
    }
    // spray off the back wheels on wet routes, a little dust on dry ones, once there's some speed
    const spd = Math.abs(this.player.v);
    if (spd > 5) {
      const wet = this.region.weather !== 'sunny';
      this.sprayAcc = (this.sprayAcc || 0) + dt * (spd - 5) * (wet ? 3 : 0.5);
      while (this.sprayAcc >= 1) {
        this.sprayAcc -= 1;
        const side = Math.random() < 0.5 ? 1 : -1;
        const w = this.road.toWorld(this.player.s - Math.sign(this.player.v) * this.player.len * 0.45, this.player.d + side * this.player.wid * 0.4);
        this.particles.emit(w, 1, wet ? '#c9d3d8' : '#b8ad92', { spread: 0.5, up: wet ? 1.2 : 0.5, life: wet ? 0.6 : 1.0, gravity: wet ? 6 : -0.2, size: 0.3 });
      }
    }
    this.particles.update(dt);
    if (this.audio && !this.attract) {
      const p = this.player;
      this.audio.engine(Math.abs(p.v) / sim.vehicle.maxSpeed, (input?.throttle || 0) + (input?.brake && p.v < 0.2 ? input.brake : 0), sim.vehicle.id, sim.over);
      this.audio.scrape(sim.over ? 0 : sim.scrapeLevel, sim.scrapeType);
      const near = { sheep: Infinity, cow: Infinity, horse: Infinity, inCab: CAMS[this.camIndex] === 'cab' };
      for (const e of this.sim.entities) {
        const k = e.kind === 'npc' && e.type === 'horse' ? 'horse' : e.kind;
        if (k in near) near[k] = Math.min(near[k], Math.abs(e.s - p.s));
      }
      this.audio.ambience(dt, this.region.id, near);
      for (const k of this.world.critterEvents.splice(0)) this.audio.critter(k);
    }
    if (this.hud && !this.attract) this.hud.update(sim, this);
  }

  render() {
    const r = this.renderer;
    this.frame = (this.frame || 0) + 1;
    // the mirror refreshes at half rate: plenty for a glance behind, half the cost
    if (this.mirrorOn && !this.attract && CAMS[this.camIndex] !== 'high' && this.frame % 2 === 0) {
      this.playerMesh.visible = false;
      r.setRenderTarget(this.mirrorRT);
      r.render(this.scene, this.mirrorCam);
      r.setRenderTarget(null);
      this.playerMesh.visible = true;
    }
    this.playerMesh.visible = CAMS[this.camIndex] !== 'cab' || this.attract || this.arrived;
    r.autoClear = true;
    r.render(this.scene, this.camera);
    if (this.mirrorOn && !this.attract && CAMS[this.camIndex] !== 'high') {
      r.autoClear = false;
      r.clearDepth();
      r.render(this.hudScene, this.hudCam);
      r.autoClear = true;
    }
    this.playerMesh.visible = true;
  }

  dispose() {
    this.scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
    });
    this.mirrorRT.dispose();
    this.envRT.dispose();
    this.renderer.renderLists.dispose();
  }
}
