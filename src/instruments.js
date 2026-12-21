// The driver's-view dashboard, drawn on a transparent canvas over the cab view (ported from the V2 prototype).
import { MPH } from './config.js';
let dusk = false; // set each frame: the interior darkens and the instruments glow amber

function circle(g, x, y, r, fill, stroke, width = 1) {
  g.beginPath();
  g.arc(x, y, r, 0, 2 * Math.PI);
  if (fill) {
    g.fillStyle = fill;
    g.fill();
  }
  if (stroke) {
    g.lineWidth = width;
    g.strokeStyle = stroke;
    g.stroke();
  }
}
function line(g, x1, y1, x2, y2, color, width) {
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
  g.lineWidth = width;
  g.strokeStyle = color;
  g.stroke();
}
function dial(g, x, y, value, max, label) {
  g.save();
  g.translate(x, y);
  circle(g, 0, 0, 74, null, '#c3c8cb', 4); // chrome bezel
  circle(g, 0, 0, 70, '#0b1215', '#6e797a', 4);
  circle(g, 0, 0, 65, null, '#32393a', 2);
  g.fillStyle = dusk ? '#ffcf86' : '#f4efd6';
  g.textAlign = 'center';
  g.font = 'bold 10px Arial';
  const theta = (n) => (0.78 + 1.44 * n) * Math.PI;
  const ticks = max === 100 ? 40 : 32;
  for (let i = 0; i <= ticks; i++) {
    const a = theta(i / ticks),
      c = Math.cos(a),
      s = Math.sin(a);
    const r = i % 4 === 0 ? 49 : 54;
    line(g, c * r, s * r, c * 59, s * 59, i > ticks - 4 && max === 80 ? '#ea9953' : dusk ? '#ffcf86' : '#ecf2dc', i % 4 === 0 ? 2.5 : 1);
    if (i % 4 === 0) g.fillText(Math.round((i * max) / ticks), c * 39, s * 39 + 3);
  }
  const a = theta(Math.min(value / max, 1));
  line(g, 0, 0, Math.cos(a) * 54, Math.sin(a) * 54, '#ff6f3b', 3);
  circle(g, 0, 0, 7, '#676c70');
  g.fillText(label, 0, 31);
  g.restore();
}
function vent(g, x, y, w) {
  g.beginPath();
  g.roundRect(x - w / 2, y, w, 40, 6);
  g.fillStyle = '#0a1012';
  g.fill();
  g.strokeStyle = '#52595a';
  g.lineWidth = 2;
  g.stroke();
  for (let i = 0; i < 5; i++) line(g, x - w / 2 + 5, y + 6 + i * 7, x + w / 2 - 5, y + 6 + i * 7, '#393f40', 3);
  line(g, x - 10, y + 20, x + 10, y + 20, '#9a9b91', 4);
}

function windscreen(g, left, right, top, centre, colour) {
  // The bonnet and centre console sit to the driver's left. The right
  // windscreen pillar is closer and wider than the far passenger pillar.
  const span = right - left;
  const paint = g.createLinearGradient(0, -174, 0, -143);
  paint.addColorStop(0, '#d7e0de');
  paint.addColorStop(0.22, colour);
  paint.addColorStop(1, '#13191a');
  g.fillStyle = paint;
  g.beginPath();
  g.moveTo(left, -125);
  g.quadraticCurveTo(centre - span * 0.32, -173, centre, -171);
  g.quadraticCurveTo(centre + span * 0.37, -171, right, -119);
  g.lineTo(right, 0);
  g.lineTo(left, 0);
  g.fill();
  for (const side of [-1, 1]) {
    const near = side > 0;
    const x = near ? right : left;
    const inset = Math.min(span * (near ? 0.15 : 0.04), near ? 185 : 54);
    const trim = near ? 60 : 28;
    const base = x - side * inset;
    const edge = x + side * 18;
    const pillar = g.createLinearGradient(base, top, base + side * trim, top - 10);
    pillar.addColorStop(0, '#363c3f');
    pillar.addColorStop(1, '#181d20');
    line(g, base, top, edge, -113, '#090e10', trim + 12);
    line(g, base, top, edge, -113, pillar, trim);
    line(g, base - side * (trim / 2 - 2), top, edge - side * (trim / 2 - 2), -113, '#52595b', 3);
  }
}

// Two wiper arms resting along the foot of the windscreen; in the rain they sweep up and back every 2.5 s.
function wipers(g, left, right, game, toScreen) {
  const span = right - left;
  const t = game.region.weather === 'drizzle' ? game.time % 2.5 : 9;
  const sweep = t < 1.1 ? Math.sin((t / 1.1) * Math.PI) : 0;
  const len = Math.min(span * 0.3, 330);
  const angle = Math.PI + 0.05 + sweep * 1.45;
  const pivots = [left + span * 0.3, left + span * 0.66].map((px) => toScreen(px, -184));
  game.wipe = { sweep, angle, pivots, len: len * toScreen.scale };
  for (const px of [left + span * 0.3, left + span * 0.66]) {
    const a = Math.PI + 0.05 + sweep * 1.45; // parked pointing left, sweeping up the glass
    const x2 = px + Math.cos(a) * len, y2 = -184 + Math.sin(a) * len * 0.75; // canvas y grows downwards
    line(g, px, -184, x2, y2, '#121517', 7);
    line(g, px, -184, x2, y2, '#3a3f42', 2);
    circle(g, px, -184, 7, '#121517');
  }
}

// Raindrops on the windscreen, in screen pixels: they gather while it drizzles and each wiper clears the sector it
// sweeps. The wipers report their screen pivots and current angle through game.wipe (set in wipers()).
function raindrops(g, w, h, game, dt) {
  const drops = (game.drops ||= []);
  if (game.region.weather === 'drizzle' && game.player.v > -1) {
    const n = Math.min(4, Math.round(dt * (14 + Math.abs(game.player.v) * 1.2) + Math.random() * 0.6));
    for (let i = 0; i < n && drops.length < 260; i++) drops.push({ x: Math.random() * w, y: Math.random() * h * 0.8, r: 1.5 + Math.random() * 3 });
  }
  const wipe = game.wipe;
  if (wipe && wipe.sweep > 0) {
    for (let i = drops.length - 1; i >= 0; i--) {
      const d = drops[i];
      for (const pv of wipe.pivots) {
        const dx = d.x - pv.x,
          dy = (d.y - pv.y) / 0.75;
        if (dx * dx + dy * dy > wipe.len * wipe.len) continue;
        let a = Math.atan2(dy, dx); // -pi..pi; the arm runs from pi (parked) through 3pi/2 (upright)
        if (a < 0) a += Math.PI * 2;
        if (a >= Math.PI && a <= wipe.angle) {
          drops.splice(i, 1);
          break;
        }
      }
    }
  }
  for (const d of drops) {
    g.fillStyle = 'rgba(225,235,245,0.32)';
    g.beginPath();
    g.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(40,50,60,0.25)';
    g.beginPath();
    g.arc(d.x, d.y + d.r * 0.35, d.r * 0.7, 0, Math.PI);
    g.fill();
  }
}

// Headlining across the top of the view: deep at the sides, thin over the mirror, with the mirror's mount.
function roof(g, w, h, game) {
  const m = game.mirrorRect;
  const mid = Math.max(4, m.top - 2);
  const side = Math.max(mid + 30, h * 0.14);
  const lining = g.createLinearGradient(0, 0, 0, side);
  lining.addColorStop(0, '#4b4741');
  lining.addColorStop(1, '#2c2a27');
  g.fillStyle = lining;
  g.beginPath();
  g.moveTo(0, 0);
  g.lineTo(w, 0);
  g.lineTo(w, side);
  g.bezierCurveTo(w * 0.8, mid, w * 0.2, mid, 0, side);
  g.closePath();
  g.fill();
  if (dusk) {
    g.fillStyle = 'rgba(6,8,18,0.55)';
    g.fill();
  }
  g.strokeStyle = '#1b1a18';
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(w, side);
  g.bezierCurveTo(w * 0.8, mid, w * 0.2, mid, 0, side);
  g.stroke();
  // sun visors folded up against the lining
  for (const [x0, x1] of [[0.06, 0.36], [0.64, 0.94]]) {
    g.fillStyle = '#3a3733';
    g.beginPath();
    g.roundRect(w * x0, mid + 2, w * (x1 - x0), Math.max(8, (side - mid) * 0.35), 6);
    g.fill();
  }
  // mount block the mirror hangs from
  g.fillStyle = '#1c1d1e';
  g.beginPath();
  g.roundRect(w / 2 - 14, 0, 28, m.top + 2, 4);
  g.fill();
}

// Scale a #rrggbb colour's brightness (used to dim the driver at dusk).
const shade = (hex, k) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (v) => Math.round(Math.min(255, v * k));
  return `rgb(${c(n >> 16)},${c((n >> 8) & 255)},${c(n & 255)})`;
};
// Closed smooth outline through the points (corners become curves).
function smooth(g, pts) {
  const n = pts.length;
  const mid = (i) => [(pts[i][0] + pts[(i + 1) % n][0]) / 2, (pts[i][1] + pts[(i + 1) % n][1]) / 2];
  const m = mid(n - 1);
  g.beginPath();
  g.moveTo(m[0], m[1]);
  for (let i = 0; i < n; i++) {
    const q = mid(i);
    g.quadraticCurveTo(pts[i][0], pts[i][1], q[0], q[1]);
  }
  g.closePath();
}
function poly(g, pts, fill) {
  g.fillStyle = fill;
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
  g.fill();
}

// The driver's gloved hands at ten to two, seen from the seat: the back of each hand lies over the rim with the
// knuckles on top and the fingers curling away behind it, the thumb rests along the inside towards the spoke, and
// the forearm runs from the wrist down and out of the bottom of the view in a jacket sleeve. Everything turns with
// the wheel except the elbows.
// farm: the tractor driver, in yellow work gloves and a waxed jacket, on the tractor's smaller wheel
function hands(g, steer, farm = false) {
  const turn = -steer * 3.6;
  const k = dusk ? 0.5 : 1;
  const R = farm ? TRACTOR_R : WHEEL_R,
    Y = farm ? TRACTOR_Y : WHEEL_Y;
  const glove = shade(farm ? '#c99a3e' : '#6b4a35', k),
    gloveHi = shade(farm ? '#e2b860' : '#8a6248', k),
    gloveLo = shade(farm ? '#8c6626' : '#3e2a1c', k),
    seam = shade(farm ? '#4a3612' : '#24170f', k);
  const coat = shade(farm ? '#4a4c2e' : '#2f3f55', k),
    coatHi = shade(farm ? '#66683f' : '#41577a', k),
    coatLo = shade(farm ? '#2c2e1a' : '#1b2431', k);
  for (const dir of [-1, 1]) {
    const a = dir * 0.72 + turn; // angle from the top of the rim
    const hx = Math.sin(a) * R,
      hy = Y - Math.cos(a) * R;
    const c = Math.cos(a),
      s = Math.sin(a);
    // local frame at the grip: u along the rim (clockwise), v outward from the hub
    const L = (u, v) => [hx + u * c + v * s, hy + u * s - v * c];

    // forearm: from the back of the hand, outside the rim, down to an elbow by the driver's side
    const [bx, by] = L(0, 40);
    const ex = dir * 560,
      ey = 460;
    const dx = ex - bx,
      dy = ey - by,
      len = Math.hypot(dx, dy),
      nx = -dy / len,
      ny = dx / len;
    const band = (w0, w1, t0, t1, off = 0) => {
      const p = (t, w, sgn) => [bx + dx * t + nx * (sgn * w + off), by + dy * t + ny * (sgn * w + off)];
      return [p(t0, w0, 1), p(t1, w1, 1), p(t1, w1, -1), p(t0, w0, -1)];
    };
    // sleeve: a rounded tube widening towards the elbow, lit along its upper side, with a few creases
    const at = (t, off) => [bx + dx * t + nx * off, by + dy * t + ny * off];
    const wAt = (t) => 30 + 40 * t;
    const mid = at(0.5, 0);
    const lit = g.createLinearGradient(mid[0] + nx * 50 * dir, mid[1] + ny * 50 * dir, mid[0] - nx * 50 * dir, mid[1] - ny * 50 * dir);
    lit.addColorStop(0, coatHi);
    lit.addColorStop(0.45, coat);
    lit.addColorStop(1, coatLo);
    g.fillStyle = lit;
    g.beginPath();
    let q = at(0.04, wAt(0.04));
    g.moveTo(q[0], q[1]);
    let c1 = at(0.5, wAt(0.5) + 8),
      e1 = at(1, wAt(1));
    g.quadraticCurveTo(c1[0], c1[1], e1[0], e1[1]);
    q = at(1, -wAt(1));
    g.lineTo(q[0], q[1]);
    c1 = at(0.5, -wAt(0.5) - 8);
    e1 = at(0.04, -wAt(0.04));
    g.quadraticCurveTo(c1[0], c1[1], e1[0], e1[1]);
    g.closePath();
    g.fill();
    g.strokeStyle = shade('#121922', k);
    g.lineWidth = 2;
    g.stroke();
    for (const [t, o, l] of [[0.2, -8, 18], [0.3, 10, 22], [0.42, -4, 26]]) {
      const [cx0, cy0] = at(t, o - l / 2),
        [cx1, cy1] = at(t + 0.03, o + l / 2);
      line(g, cx0, cy0, cx1, cy1, coatLo, 2.5);
    }
    poly(g, band(32, 35, 0.02, 0.09), coatLo); // cuff

    g.save();
    g.translate(hx, hy);
    g.rotate(a); // now +x runs along the rim and -y points outward
    // soft shadow the hand throws across the rim
    g.fillStyle = 'rgba(0,0,0,0.28)';
    g.beginPath();
    g.ellipse(dir * 6, 10, 46, 20, 0, 0, Math.PI * 2);
    g.fill();
    // fingers cross the front of the rim and curl away behind its inner edge, darkening as they go
    const fade = g.createLinearGradient(0, -6, 0, 20);
    fade.addColorStop(0, glove);
    fade.addColorStop(1, gloveLo);
    for (let f = 0; f < 4; f++) {
      const x = dir * (-26 + f * 17) + dir * 4;
      g.fillStyle = fade;
      g.beginPath();
      g.roundRect(x - 8, -12, 16, 31 - Math.abs(f - 1.5) * 3, [4, 4, 8, 8]);
      g.fill();
      g.strokeStyle = seam;
      g.lineWidth = 1.5;
      g.stroke();
    }
    // thumb: a short pad hooked over the inner edge of the rim beside the index finger
    g.fillStyle = glove;
    g.beginPath();
    g.ellipse(-dir * 34, 4, 10, 15, dir * 0.5, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = seam;
    g.lineWidth = 1.5;
    g.stroke();
    g.fillStyle = gloveHi;
    g.beginPath();
    g.ellipse(-dir * 36, 0, 4, 7, dir * 0.5, 0, Math.PI * 2);
    g.fill();
    // back of the hand, resting on the outside of the rim, with a row of knuckles along its front edge
    g.beginPath();
    g.moveTo(-34, -14);
    for (let f = 0; f < 4; f++) {
      const x0 = -34 + f * 17,
        x1 = x0 + 17;
      g.quadraticCurveTo((x0 + x1) / 2, -4, x1, -14);
    }
    g.bezierCurveTo(44, -30, 30, -52, 10, -54);
    g.lineTo(-10, -54);
    g.bezierCurveTo(-30, -52, -44, -30, -34, -14);
    g.closePath();
    const back = g.createLinearGradient(0, -54, 0, -6);
    back.addColorStop(0, gloveLo);
    back.addColorStop(0.6, glove);
    back.addColorStop(1, gloveHi);
    g.fillStyle = back;
    g.fill();
    g.strokeStyle = seam;
    g.lineWidth = 2;
    g.stroke();
    // tendon lines and a stitched seam on the back of the glove
    for (let f = 0; f < 3; f++) line(g, -12 + f * 12, -40, -17 + f * 17, -16, shade('#5b3f2c', k), 2);
    // wrist strap with a press stud, as on leather driving gloves
    g.fillStyle = gloveLo;
    g.beginPath();
    g.roundRect(-22, -53, 44, 9, 4);
    g.fill();
    circle(g, dir * 12, -48.5, 3.2, shade('#c9b48a', k), seam, 1);
    g.restore();
  }
}

// The driver's door on the right: window frame, sill and the top of the door card.
function door(g, right) {
  g.fillStyle = '#1d2022';
  g.beginPath();
  g.moveTo(right - 120, 10);
  g.lineTo(right - 70, -250);
  g.lineTo(right + 30, -290);
  g.lineTo(right + 30, 10);
  g.fill();
  line(g, right - 70, -250, right + 30, -290, '#55595b', 6); // window sill
  g.fillStyle = '#2c3033';
  g.beginPath();
  g.moveTo(right - 100, 10);
  g.lineTo(right - 62, -200);
  g.lineTo(right + 30, -232);
  g.lineTo(right + 30, 10);
  g.fill();
  line(g, right - 80, -120, right - 20, -136, '#7d8285', 10); // door pull
}

// A small gauge with a chrome bezel: value 0..1 between the end marks.
function gauge(g, x, y, value, label, warn) {
  g.save();
  g.translate(x, y);
  circle(g, 0, 0, 29, '#0b1215', '#c3c8cb', 3);
  g.fillStyle = '#f4efd6';
  g.font = 'bold 8px Arial';
  g.textAlign = 'center';
  for (let i = 0; i <= 4; i++) {
    const t = (0.8 + 0.4 * (i / 4)) * Math.PI;
    line(g, Math.cos(t) * 20, Math.sin(t) * 20, Math.cos(t) * 25, Math.sin(t) * 25, i === warn ? '#ea9953' : '#ecf2dc', 1.5);
  }
  g.fillText(label, 0, 14);
  const t = (0.8 + 0.4 * Math.min(1, Math.max(0, value))) * Math.PI;
  line(g, 0, 0, Math.cos(t) * 22, Math.sin(t) * 22, '#ff6f3b', 2.5);
  circle(g, 0, 0, 4, '#676c70');
  g.restore();
}

// Radio in the centre console: amber display and two knobs.
function radio(g, x, y) {
  g.fillStyle = '#0d1214';
  g.beginPath();
  g.roundRect(x - 92, y, 184, 30, 5);
  g.fill();
  g.strokeStyle = '#4c5254';
  g.lineWidth = 2;
  g.stroke();
  g.fillStyle = '#2a1d0c';
  g.fillRect(x - 40, y + 6, 80, 18);
  g.fillStyle = '#ffb347';
  g.font = 'bold 13px monospace';
  g.textAlign = 'center';
  g.fillText('FM 93.5', x, y + 20);
  for (const dir of [-1, 1]) circle(g, x + dir * 66, y + 15, 10, '#272d30', '#8a9092', 2);
}

// A row of rocker switches.
function switches(g, x, y, n) {
  for (let i = 0; i < n; i++) {
    g.fillStyle = '#0f1416';
    g.beginPath();
    g.roundRect(x + i * 30, y, 22, 30, 4);
    g.fill();
    g.fillStyle = '#2b3235';
    g.beginPath();
    g.roundRect(x + i * 30 + 3, y + 3 + (i % 2) * 10, 16, 14, 3);
    g.fill();
  }
}

// At dusk, instruments drawn inside this get a soft amber backlight.
function glow(g, draw) {
  if (dusk) {
    g.shadowColor = 'rgba(255,170,80,0.85)';
    g.shadowBlur = 14;
  }
  draw();
  g.shadowBlur = 0;
}

const WHEEL_R = 250; // a big wheel, close to the driver
const WHEEL_Y = 62;

// Gear lever and handbrake on the centre console, poking up in front of the lower centre stack. The lever leans
// into D or R and back to N; the handbrake comes up whenever the car is standing still.
function gearAndBrake(g, x, game, p) {
  const k = dusk ? 0.5 : 1;
  const target = p.v < -0.2 ? 0.32 : p.v > 0.2 ? -0.22 : 0;
  game.gearLean = (game.gearLean || 0) + (target - (game.gearLean || 0)) * 0.15;
  game.handbrake = (game.handbrake || 0) + ((Math.abs(p.v) < 0.3 ? 1 : 0) - (game.handbrake || 0)) * 0.12;

  // handbrake: a grip rising from between the seats when it's on, dropping out of view when it's off
  g.save();
  g.translate(x - 150, 95 + (1 - game.handbrake) * 45);
  g.rotate(0.95);
  g.fillStyle = shade('#1a1d1f', k);
  g.beginPath();
  g.roundRect(-14, -125, 28, 130, 13);
  g.fill();
  g.fillStyle = shade('#2f3538', k);
  g.beginPath();
  g.roundRect(-8, -119, 8, 110, 4);
  g.fill();
  circle(g, 0, -122, 7, shade('#b8bdbf', k), shade('#5c6264', k), 2);
  g.restore();

  // gear lever at the bottom edge of the view: top of the leather gaiter, chrome collar and a round knob
  g.fillStyle = shade('#151819', k);
  g.beginPath();
  g.moveTo(x - 70, 60);
  g.quadraticCurveTo(x - 34, 26, x - 18, 4);
  g.lineTo(x + 18, 4);
  g.quadraticCurveTo(x + 34, 26, x + 70, 60);
  g.fill();
  line(g, x - 24, 14, x + 24, 14, shade('#272c2e', k), 3);
  g.save();
  g.translate(x, 6);
  g.rotate(game.gearLean);
  circle(g, 0, 0, 9, shade('#8d9395', k), null);
  line(g, 0, 0, 0, -16, shade('#9aa0a2', k), 8);
  const knob = g.createRadialGradient(-7, -42, 3, 0, -34, 22);
  knob.addColorStop(0, shade('#5d6366', k));
  knob.addColorStop(1, shade('#0d0f10', k));
  circle(g, 0, -34, 20, knob, shade('#050607', k), 2);
  g.lineWidth = 1.5;
  g.strokeStyle = shade('#c9cdce', k);
  g.beginPath();
  for (const dx of [-8, 0, 8]) {
    g.moveTo(dx, -41);
    g.lineTo(dx, -28);
  }
  g.moveTo(-8, -34.5);
  g.lineTo(8, -34.5);
  g.stroke();
  g.restore();
}

function cockpit(g, w, h, game) {
  const sim = game.sim;
  const p = sim.player;
  const mph = Math.abs(p.v) * MPH;
  // an upright phone has room for the wheel only if the sides of the dash are cropped
  const portrait = h > w;
  const scale = portrait ? Math.min(h / 740, w / 640) : Math.min(h / 740, w / 1160);
  const base = h - (portrait ? game.touchH || 0 : 0); // sit above the touch buttons, which then rest on the dash
  const left = (-w * game.driverX) / scale;
  const right = left + w / scale;
  const car = sim.vehicle.id !== 'tractor';
  dusk = !!game.region.atDusk;
  const centre = car ? Math.max(left + 165, -403) : 0;
  g.save();
  // the dashboard sinks under braking and rises and falls with the driver's head
  g.translate(w * game.driverX, base + Math.min(5, p.longAcc) * scale * 0.8 - (game.headBob || 0) * 600 * scale);
  g.scale(scale, scale);
  if (car) windscreen(g, left, right, -h / scale - 24, centre, game.colour);
  const ox = w * game.driverX,
    oy = base + Math.min(5, p.longAcc) * scale * 0.8 - (game.headBob || 0) * 600 * scale;
  const toScreen = Object.assign((x, y) => ({ x: ox + x * scale, y: oy + y * scale }), { scale });
  if (car) wipers(g, left, right, game, toScreen);
  const panel = g.createLinearGradient(0, -173, 0, -10);
  panel.addColorStop(0, '#414749');
  panel.addColorStop(0.36, '#202427');
  panel.addColorStop(1, '#0a0f10');
  g.fillStyle = panel;
  g.beginPath();
  g.moveTo(left, 10 + (h - base) / scale);
  g.lineTo(left, -124);
  g.quadraticCurveTo(centre, -178, right, -124);
  g.lineTo(right, 10 + (h - base) / scale);
  g.fill();
  if (dusk) {
    g.fillStyle = 'rgba(6,8,18,0.5)';
    g.fill(); // same dash outline, darkened
  }
  line(g, left, -70, right, -70, '#898678', 4);
  if (car) {
    // a body-coloured rail along the top of the dash, as on older cars
    g.beginPath();
    g.moveTo(left, -124);
    g.quadraticCurveTo(centre, -178, right, -124);
    g.lineWidth = 9;
    g.strokeStyle = game.colour;
    g.stroke();
    door(g, right);
  }
  if (car) {
    // Twin centre vents and a recessed hazard switch, left of the binnacle.
    for (const dir of [-1, 1]) vent(g, centre + dir * 81, -127, 109);
    g.fillStyle = '#12181a';
    g.beginPath();
    g.roundRect(centre - 17, -125, 34, 36, 6);
    g.fill();
    g.beginPath();
    g.moveTo(centre, -118);
    g.lineTo(centre + 11, -99);
    g.lineTo(centre - 11, -99);
    g.closePath();
    g.strokeStyle = '#e65846';
    g.lineWidth = 3;
    g.stroke();
    glow(g, () => radio(g, centre, -86));
    g.fillStyle = '#080e10';
    g.beginPath();
    g.roundRect(centre - 130, -57, 260, 60, 8);
    g.fill();
    for (const dir of [-1, 1]) {
      const x = centre + dir * 100 - (dir < 0 ? 8 : 0);
      circle(g, x, -26, 18, '#262d30', '#707572', 3);
      line(g, x, -41, x, -33, '#efcf8e', 2);
    }
    g.fillStyle = '#182824';
    g.fillRect(centre - 86, -43, 112, 34); // left of centre, clear of the gear knob
    g.fillStyle = '#ffc879';
    g.font = 'bold 18px monospace';
    g.textAlign = 'center';
    g.fillText(Math.floor(sim.time / 60) + ':' + String(Math.floor(sim.time % 60)).padStart(2, '0'), centre - 30, -20);
  } else vent(g, -319, -124, 110);
  vent(g, Math.min(360, right - 60), -124, 96);
  g.fillStyle = '#14191a';
  g.beginPath();
  g.roundRect(-206, -187, 412, 240, 69);
  g.fill();
  glow(g, () => {
    dial(g, -88, -100, mph, 80, 'MPH');
    dial(g, 88, -100, sim.health, 100, 'CAR %');
  });
  const done = Math.min(1, p.s / sim.road.length);
  glow(g, () => {
    gauge(g, -252, -112, 0.85 - 0.5 * done, 'FUEL', 0); // the tank drains along the route
    gauge(g, 252, -112, Math.min(0.5, sim.time / 60), 'TEMP', 4); // warms to the middle in the first minute
  });
  if (car) switches(g, Math.min(300, right - 150), -66, 4);
  g.textAlign = 'center';
  g.fillStyle = '#ffcf70';
  g.font = 'bold 18px monospace';
  g.fillText(p.v < -0.2 ? 'R' : p.v > 0.2 ? 'D' : 'N', 0, -118);
  if (car) gearAndBrake(g, centre + 62, game, p);
  if ((game.handbrake || 0) > 0.5) {
    // handbrake warning lamp between the dials
    g.save();
    g.shadowColor = '#ff3b2f';
    g.shadowBlur = 10;
    circle(g, 0, -92, 9, null, '#ff4a3a', 2.5);
    g.fillStyle = '#ff4a3a';
    g.font = 'bold 12px sans-serif';
    g.fillText('!', 0, -88);
    g.restore();
  }
  g.save();
  g.translate(0, WHEEL_Y);
  g.rotate(-p.steer * 3.6);
  // thick leather rim: dark edge, warm leather, a highlight along the top face and a stitched seam
  circle(g, 0, 0, WHEEL_R, null, '#0c0b0a', 50);
  circle(g, 0, 0, WHEEL_R, null, '#2b2420', 40);
  circle(g, 0, 0, WHEEL_R + 8, null, '#3d342e', 10);
  g.setLineDash([9, 7]);
  circle(g, 0, 0, WHEEL_R - 6, null, '#6b5a4c', 2);
  g.setLineDash([]);
  line(g, 0, -WHEEL_R - 18, 0, -WHEEL_R + 16, '#e4b968', 8); // straight-ahead marker
  for (const dir of [-1, 1]) {
    line(g, dir * (WHEEL_R - 4), -34, 0, 0, '#0b0f10', 46);
    line(g, dir * (WHEEL_R - 20), -36, 0, 0, '#72787a', 5);
  }
  circle(g, 0, 0, 76, '#202526', '#101617', 6);
  circle(g, 0, -17, 21, '#15191a', '#888f91', 2);
  g.restore();
  hands(g, p.steer);
  g.restore();
}

// ---------------- tractor cab ----------------
// A tractor sits you up high in a glass box: slim corner pillars, a long bonnet with its exhaust stack and air
// pre-cleaner out in front, a small painted instrument pod on the steering column, a thin black three-spoke wheel
// with a spinner knob, and the hydraulic levers by your right knee.
const TRACTOR_R = 215;
const TRACTOR_Y = 70;

// White-faced agricultural dial with black figures.
function farmDial(g, x, y, r, value, max, label, step) {
  g.save();
  g.translate(x, y);
  circle(g, 0, 0, r + 4, '#111', '#2a2d2c', 3);
  circle(g, 0, 0, r, dusk ? '#e9d9a8' : '#f2f0e6', null);
  const theta = (n) => (0.75 + 1.5 * n) * Math.PI;
  g.fillStyle = '#16191a';
  g.textAlign = 'center';
  g.font = `bold ${Math.round(r * 0.2)}px Arial`;
  for (let v = 0; v <= max; v += step / 2) {
    const a = theta(v / max),
      c = Math.cos(a),
      s = Math.sin(a),
      major = Math.abs(v % step) < 1e-6;
    line(g, c * r * (major ? 0.74 : 0.82), s * r * (major ? 0.74 : 0.82), c * r * 0.9, s * r * 0.9, v > max * 0.85 ? '#c8261f' : '#16191a', major ? 2.5 : 1.2);
    if (major) g.fillText(String(v), c * r * 0.56, s * r * 0.56 + r * 0.07);
  }
  g.font = `bold ${Math.round(r * 0.15)}px Arial`;
  g.fillText(label, 0, -r * 0.22); // above the hub, clear of the figures at the bottom
  const a = theta(Math.min(value / max, 1));
  line(g, 0, 0, Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82, '#e0461f', 3);
  circle(g, 0, 0, r * 0.1, '#16191a');
  g.restore();
}

function lever(g, x0, y0, x1, y1, knob) {
  line(g, x0, y0, x1, y1, '#3a3e40', 9);
  line(g, x0 - 2, y0, x1 - 2, y1, '#8d9496', 2);
  circle(g, x1, y1, 15, knob, '#111', 2);
  circle(g, x1 - 4, y1 - 5, 4, 'rgba(255,255,255,0.45)');
}

function tractorCab(g, w, h, game) {
  const sim = game.sim,
    p = sim.player,
    mph = Math.abs(p.v) * MPH;
  dusk = !!game.region.atDusk;
  const k = dusk ? 0.55 : 1;
  const paint = shade(game.colour.startsWith('#') ? game.colour : '#3d7a3a', k),
    paintHi = shade(game.colour.startsWith('#') ? game.colour : '#3d7a3a', 1.35 * k),
    paintLo = shade(game.colour.startsWith('#') ? game.colour : '#3d7a3a', 0.6 * k);
  const portrait = h > w;
  const scale = portrait ? Math.min(h / 740, w / 600) : Math.min(h / 740, w / 1160);
  const base = h - (portrait ? game.touchH || 0 : 0);
  const left = -w / 2 / scale,
    right = -left,
    top = -base / scale;
  const oy = base + Math.min(5, p.longAcc) * scale * 0.8 - (game.headBob || 0) * 600 * scale;
  g.save();
  g.translate(w / 2, oy);
  g.scale(scale, scale);

  // bonnet: a long painted hood narrowing away from the cab, with a ridge down the middle and louvres on the sides
  const hoodTop = top * 0.47,
    hoodBase = -150;
  const hood = g.createLinearGradient(0, hoodTop, 0, hoodBase);
  hood.addColorStop(0, paintHi);
  hood.addColorStop(1, paintLo);
  g.fillStyle = hood;
  g.beginPath();
  g.moveTo(-200, hoodBase);
  g.lineTo(-62, hoodTop + 8);
  g.quadraticCurveTo(0, hoodTop - 6, 62, hoodTop + 8);
  g.lineTo(200, hoodBase);
  g.closePath();
  g.fill();
  line(g, 0, hoodTop, 0, hoodBase, shade('#ffffff', 0.25 * k + 0.1), 3);
  for (let i = 1; i < 6; i++) {
    const t = i / 6,
      y = hoodTop + (hoodBase - hoodTop) * t,
      x = 62 + (200 - 62) * t;
    for (const dir of [-1, 1]) line(g, dir * (x - 8), y, dir * (x - 8 - 24 * t), y, paintLo, 3);
  }
  // air pre-cleaner bowl on the left and the exhaust stack with its rain flap on the right
  const ey = hoodBase + (hoodTop - hoodBase) * 0.55;
  g.fillStyle = shade('#1c1f20', k);
  g.fillRect(-120, ey - 70, 18, 72);
  circle(g, -111, ey - 78, 16, shade('#2b2f30', k), shade('#111', k), 2);
  g.fillStyle = shade('#151718', k);
  g.fillRect(92, top * 0.62, 16, ey - top * 0.62 + 4);
  g.save();
  g.translate(108, top * 0.62);
  g.rotate(-0.5 - Math.min(0.5, mph / 50)); // the flap lifts as the engine works harder
  g.fillRect(-20, -4, 22, 5);
  g.restore();

  // cab frame: slim black corner pillars, the door frame and the roof edge
  g.fillStyle = '#121414';
  g.fillRect(left, top, 34, -top + 10);
  g.fillRect(right - 34, top, 34, -top + 10);
  line(g, left + 34, top * 0.45, left + 120, top * 0.45, '#121414', 10); // door handle rail
  g.fillStyle = shade('#3b3f3d', k);
  g.fillRect(left, top, right - left, 46);
  line(g, left, top + 46, right, top + 46, '#121414', 6);

  // floor and front bulkhead, then the instrument pod on the steering column
  g.fillStyle = shade('#262a29', k);
  g.beginPath();
  g.moveTo(left, 10 + (h - base) / scale);
  g.lineTo(left, -110);
  g.lineTo(-200, hoodBase);
  g.lineTo(200, hoodBase);
  g.lineTo(right, -110);
  g.lineTo(right, 10 + (h - base) / scale);
  g.fill();
  line(g, -200, hoodBase, 200, hoodBase, '#121414', 5);
  g.fillStyle = paint;
  g.beginPath();
  g.roundRect(-170, -255, 340, 110, 26);
  g.fill();
  g.fillStyle = shade('#1a1d1d', k);
  g.beginPath();
  g.roundRect(-158, -246, 316, 92, 20);
  g.fill();
  glow(g, () => {
    farmDial(g, -78, -200, 40, 8 + Math.min(17, mph * 0.7), 25, 'RPM×100', 5);
    farmDial(g, 78, -200, 40, mph, 30, 'MPH', 10);
  });
  // warning lamps between the dials, and the F-N-R shuttle indicator
  const lamps = [
    ['#ff4a3a', (game.handbrake || 0) > 0.5],
    ['#ffb12e', sim.health < 50],
    ['#46d36a', p.v > 0.2],
  ];
  lamps.forEach(([c, on], i) => circle(g, 0, -232 + i * 20, 6, on ? c : '#2c3132', '#0c0e0e', 1.5));
  game.handbrake = (game.handbrake || 0) + ((Math.abs(p.v) < 0.3 ? 1 : 0) - (game.handbrake || 0)) * 0.12;
  g.fillStyle = '#ffcf70';
  g.font = 'bold 15px monospace';
  g.textAlign = 'center';
  g.fillText(p.v < -0.2 ? 'R' : p.v > 0.2 ? 'F' : 'N', 0, -162);

  // levers: the gear lever by the left knee, the hydraulic linkage levers by the right
  if (!portrait) {
    // an upright phone has no room beside the wheel for them
    lever(g, left + 150, 40, left + 190, -70, '#1b1d1e');
    lever(g, right - 150, 40, right - 210, -90, '#c8261f');
    lever(g, right - 115, 40, right - 160, -60, '#e2b41e');
    lever(g, right - 85, 40, right - 110, -36, '#1b1d1e');
  }

  // steering column and the thin hard-plastic wheel, with a spinner knob for one-handed turns in the yard
  g.fillStyle = '#151718';
  g.fillRect(-26, -150, 52, 170);
  g.save();
  g.translate(0, TRACTOR_Y);
  g.rotate(-p.steer * 3.6);
  circle(g, 0, 0, TRACTOR_R, null, '#0b0c0c', 24);
  circle(g, 0, 0, TRACTOR_R - 4, null, '#2a2d2e', 8);
  for (const a of [Math.PI / 2, Math.PI * 1.17, Math.PI * 1.83]) {
    line(g, 0, 0, Math.cos(a) * TRACTOR_R, Math.sin(a) * TRACTOR_R, '#0b0c0c', 18);
    line(g, 0, 0, Math.cos(a) * (TRACTOR_R - 10), Math.sin(a) * (TRACTOR_R - 10), '#2a2d2e', 4);
  }
  circle(g, 0, 0, 44, '#111314', '#2a2d2e', 4);
  circle(g, 0, 0, 20, paint);
  // spinner knob, low on the right of the rim
  circle(g, Math.cos(0.35) * TRACTOR_R, Math.sin(0.35) * TRACTOR_R, 17, '#151718', '#3d4244', 3);
  circle(g, Math.cos(0.35) * TRACTOR_R - 5, Math.sin(0.35) * TRACTOR_R - 6, 5, 'rgba(255,255,255,0.35)');
  g.restore();
  hands(g, p.steer, true);
  g.restore();
}

export function instruments(cv, game) {
  const cab = game.camIndex === 1 && !game.arrived && !game.attract;
  cv.hidden = !cab;
  cv.parentElement.classList.toggle('cab', cab); // lets the HUD panels move off the dashboard
  if (!cab) return;
  const w = innerWidth,
    h = innerHeight,
    dpr = Math.min(1.5, devicePixelRatio);
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    game.touchH = document.getElementById('touch')?.offsetHeight || 0; // measured on resize only, not every frame
  }
  const g = cv.getContext('2d');
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, w, h);
  const now = performance.now();
  const dt = Math.min(0.1, (now - (game.dropT || now)) / 1000);
  game.dropT = now;
  if (game.sim.vehicle.id !== 'tractor') raindrops(g, w, h, game, dt);
  if (game.sim.vehicle.id !== 'tractor') roof(g, w, h, game);
  if (game.sim.vehicle.id === 'tractor') tractorCab(g, w, h, game);
  else cockpit(g, w, h, game);
  if (game.doorGlass.visible && game.mirrorOn) doorMirror(g, w, game.doorMirrorRect, game.colour);
}

// Housing and arm for the door mirror; the glass itself is a WebGL quad behind this canvas, so cut a hole for it.
function doorMirror(g, w, r, colour) {
  g.fillStyle = '#1b1f21';
  g.beginPath();
  g.moveTo(r.x + r.w, r.y + r.h * 0.55);
  g.lineTo(w, r.y + r.h * 0.4);
  g.lineTo(w, r.y + r.h * 0.95);
  g.lineTo(r.x + r.w, r.y + r.h * 0.85);
  g.fill();
  g.fillStyle = colour; // housing in the car's paint
  g.beginPath();
  g.roundRect(r.x - 9, r.y - 9, r.w + 18, r.h + 18, 14);
  g.fill();
  g.globalCompositeOperation = 'destination-out';
  g.beginPath();
  g.roundRect(r.x, r.y, r.w, r.h, 8);
  g.fill();
  g.globalCompositeOperation = 'source-over';
}
