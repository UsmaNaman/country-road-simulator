// Entry point: menu, game lifecycle, pause and results screens, main loop.
import * as THREE from 'three';
import { Game } from './game.js';
import { HUD, fmtTime } from './hud.js';
import { Input } from './input.js';
import { AudioSys } from './audio.js';
import { REGIONS, REGION_ORDER, VEHICLES, VEHICLE_ORDER } from './config.js';
import { updateFeedbackLinks } from './feedback.js';
import { topScores, submitScore, nameProblem, dailyKey, dailySeed } from './leaderboard.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);

// ---------- errors are shown on screen rather than failing silently ----------
function showError(msg) {
  const el = $('error');
  el.hidden = false;
  el.textContent = String(msg).slice(0, 800);
}
window.addEventListener('error', (e) => showError(e.error?.stack || e.message));
window.addEventListener('unhandledrejection', (e) => showError(e.reason?.stack || e.reason));

// ---------- persistence (best-effort: storage can be unavailable) ----------
const store = {
  get(k, def) {
    try {
      const v = localStorage.getItem('crs.' + k);
      return v === null ? def : JSON.parse(v);
    } catch {
      return def;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem('crs.' + k, JSON.stringify(v));
    } catch {
      /* private mode etc. */
    }
  },
};

// ---------- renderer ----------
const canvas = $('game');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: params.has('shot') });
} catch (e) {
  showError('This browser could not start 3D graphics (WebGL), so the game cannot run here. Try an up-to-date Chrome, Edge, Firefox or Safari, and check that hardware acceleration is switched on.');
  throw e;
}
// phones and tablets get a lighter setup: fewer pixels and no shadow pass
const lowPower = window.matchMedia?.('(pointer: coarse)').matches || params.get('quality') === 'low';
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1.25 : 1.5));
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.shadowMap.enabled = !lowPower;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const hud = new HUD();
const input = new Input();
input.bindTouch($('touch'));
const audio = new AudioSys();

// ---------- no zooming on phones and tablets ----------
// The viewport tag and CSS touch-action block most of it; Safari also needs its pinch gestures cancelled.
for (const ev of ['gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(ev, (e) => e.preventDefault(), { passive: false });
document.addEventListener('touchmove', (e) => e.touches.length > 1 && e.preventDefault(), { passive: false });
document.addEventListener('dblclick', (e) => e.preventDefault());
// If a page does end up zoomed in, snap it back once the fingers lift: re-applying the viewport
// tag makes iOS reset its zoom.
{
  const meta = document.querySelector('meta[name=viewport]');
  const base = meta?.content;
  let fingers = 0;
  let timer = 0;
  const unzoom = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!meta || fingers > 0 || !(window.visualViewport?.scale > 1.01)) return;
      meta.content = base.replace('initial-scale=1', 'initial-scale=1.0');
      requestAnimationFrame(() => (meta.content = base));
      window.scrollTo(0, 0);
    }, 400);
  };
  document.addEventListener('touchstart', (e) => (fingers = e.touches.length), { passive: true });
  document.addEventListener('touchend', (e) => ((fingers = e.touches.length), unzoom()), { passive: true });
  window.visualViewport?.addEventListener('resize', unzoom);
}

const state = {
  mode: 'menu',
  region: REGIONS[store.get('region', 'england')] ? store.get('region', 'england') : 'england',
  vehicle: VEHICLES[store.get('vehicle', 'hatch')] ? store.get('vehicle', 'hatch') : 'hatch',
  colour: store.get('colour', 0),
  random: store.get('random', false),
  daily: store.get('daily', false) && !store.get('random', false),
  route: null, // leaderboard key for the current run: a region, or daily-<region>-<yyyymmdd>
  dusk: params.has('dusk') ? params.get('dusk') === '1' : store.get('dusk', false),
  seed: null,
  game: null,
  paused: false,
  hints: store.get('hints', true),
  mirror: store.get('mirror', true),
  sound: store.get('sound', true),
};
audio.setMuted(!state.sound);
hud.hintsOn = state.hints;

// ---------- menu ----------
const DIFFICULTY = { england: 3, wales: 2, scotland: 2 };
// Side views for the menu cards, rounded to match the cars on the road. The shoulder highlight keeps a black car readable on a dark card.
const VEHICLE_SVG = {
  hatch:
    '<path d="M6 32Q6 25 12 24L20 22Q26 14 34 14H42Q48 14 52 22L57 24Q61 25 61 30V32Q61 34 59 34H8Q6 34 6 32Z"/><path d="M23 22Q28 16.5 34 16.5H41Q45.5 16.5 49 22Z" fill="#cfe3ef"/><rect x="36" y="16" width="2.2" height="6.5" fill="currentColor"/>' +
    '<path d="M11 25.5 H57" stroke="#fff" stroke-opacity=".3" stroke-width="1.2"/><rect x="58" y="26" width="2.5" height="2.5" rx="1" fill="#ffe9a8"/><rect x="6.5" y="26" width="2" height="2.5" rx="1" fill="#d8443c"/><circle cx="17" cy="34" r="6" fill="#1d1d1d"/><circle cx="17" cy="34" r="2.5" fill="#b9bec2"/><circle cx="50" cy="34" r="6" fill="#1d1d1d"/><circle cx="50" cy="34" r="2.5" fill="#b9bec2"/>',
  estate:
    '<path d="M4 32Q4 25 9 24L13 16Q14 14 17 14H44Q49 14 52 21L58 23.5Q62 24.5 62 29V32Q62 34 60 34H6Q4 34 4 32Z"/><path d="M15.5 21.5L17.6 16.5H43Q47 16.5 49.5 21.5Z" fill="#cfe3ef"/><rect x="27" y="16" width="2.2" height="6" fill="currentColor"/><rect x="38" y="16" width="2.2" height="6" fill="currentColor"/>' +
    '<path d="M8 25.5 H58" stroke="#fff" stroke-opacity=".3" stroke-width="1.2"/><rect x="59" y="25.5" width="2.5" height="2.5" rx="1" fill="#ffe9a8"/><rect x="4.5" y="25.5" width="2" height="2.5" rx="1" fill="#d8443c"/><circle cx="16" cy="34" r="6" fill="#1d1d1d"/><circle cx="16" cy="34" r="2.5" fill="#b9bec2"/><circle cx="51" cy="34" r="6" fill="#1d1d1d"/><circle cx="51" cy="34" r="2.5" fill="#b9bec2"/>',
  suv:
    '<path d="M4 32V22Q4 19 7 18L11 12Q12 10 15 10H46Q50 10 53 16L59 18Q62 19 62 23V32Q62 34 60 34H6Q4 34 4 32Z"/><path d="M13 17L15.5 12.5H45Q48 12.5 50 17Z" fill="#cfe3ef"/><rect x="27" y="12" width="2.2" height="5.5" fill="currentColor"/><rect x="38" y="12" width="2.2" height="5.5" fill="currentColor"/>' +
    '<path d="M7 21.5 H59" stroke="#fff" stroke-opacity=".3" stroke-width="1.2"/><rect x="59" y="22" width="2.5" height="2.5" rx="1" fill="#ffe9a8"/><rect x="4.5" y="22" width="2" height="2.5" rx="1" fill="#d8443c"/><circle cx="16" cy="34" r="7" fill="#1d1d1d"/><circle cx="16" cy="34" r="2.9" fill="#b9bec2"/><circle cx="50" cy="34" r="7" fill="#1d1d1d"/><circle cx="50" cy="34" r="2.9" fill="#b9bec2"/>',
  tractor:
    '<rect x="10" y="6" width="18" height="20" rx="3" fill="#cfe3ef" stroke="currentColor" stroke-width="3"/><rect x="7" y="3" width="24" height="4" rx="2"/><path d="M27 16H52Q57 16 58 21V28H27Z"/><rect x="55.5" y="19" width="2" height="7" rx="1" fill="#333"/><rect x="46" y="6" width="3" height="11" rx="1" fill="#555"/>' +
    '<circle cx="19" cy="31" r="10" fill="#1d1d1d"/><circle cx="19" cy="31" r="4.5" fill="#b9bec2"/><circle cx="52" cy="34" r="6" fill="#1d1d1d"/><circle cx="52" cy="34" r="2.5" fill="#b9bec2"/>',
};

function bestFor(region, vehicle) {
  return store.get(`best.${region}.${vehicle}`, 0);
}

function renderMenu() {
  queueMicrotask(fillWorldBest);
  const rbox = $('regions');
  rbox.innerHTML = '';
  for (const id of REGION_ORDER) {
    const r = REGIONS[id];
    const best = Math.max(...VEHICLE_ORDER.map((v) => bestFor(id, v)));
    const b = document.createElement('button');
    b.className = 'card' + (state.region === id ? ' sel' : '');
    b.innerHTML = `
      <div class="stripe" style="background:linear-gradient(90deg, ${r.stripe[0]} 50%, ${r.stripe[1]} 50%)"></div>
      <div class="kicker">${r.name}</div>
      <div class="name"></div>
      <p class="blurb"></p>
      <div class="stat"><span>Tightness</span><span class="dots">${dots(DIFFICULTY[id], 3)}</span></div>
      <div class="best">${best ? 'Best: ' + best.toLocaleString('en-GB') : '&nbsp;'}</div>
      <div class="world" data-world="${id}"></div>`;
    b.querySelector('.name').textContent = r.title;
    b.querySelector('.blurb').textContent = r.blurb;
    b.onclick = () => {
      state.region = id;
      store.set('region', id);
      renderMenu();
      startAttract();
    };
    rbox.appendChild(b);
  }
  const vbox = $('vehicles');
  vbox.innerHTML = '';
  for (const id of VEHICLE_ORDER) {
    const v = VEHICLES[id];
    const col = v.colors[Math.min(state.colour, v.colors.length - 1)];
    const best = bestFor(state.region, id);
    const b = document.createElement('button');
    b.className = 'card' + (state.vehicle === id ? ' sel' : '');
    b.innerHTML = `
      <svg viewBox="0 0 66 42" style="color:${state.vehicle === id ? col : v.colors[0]}" fill="currentColor" aria-hidden="true">${VEHICLE_SVG[id]}</svg>
      <div class="name"></div>
      <div class="stat"><span>Width</span><span class="dots">${dots(v.stats.width, 5)}</span></div>
      <div class="stat"><span>Top speed</span><span class="dots">${dots(v.stats.speed, 5)}</span></div>
      <div class="stat"><span>Toughness</span><span class="dots">${dots(v.stats.toughness, 5)}</span></div>
      <span class="mult">Score ×${v.mult.toFixed(2)}</span>
      ${best ? `<div class="best">Best here: ${best.toLocaleString('en-GB')}</div>` : ''}`;
    b.querySelector('.name').textContent = v.name;
    b.title = v.blurb;
    b.onclick = () => {
      state.vehicle = id;
      state.colour = Math.min(state.colour, v.colors.length - 1);
      store.set('vehicle', id);
      renderMenu();
    };
    vbox.appendChild(b);
  }
  const cbox = $('colours');
  cbox.innerHTML = '<span class="lbl">Paint:</span>';
  VEHICLES[state.vehicle].colors.forEach((c, i) => {
    const s = document.createElement('button');
    s.className = 'swatch' + (state.colour === i ? ' sel' : '');
    s.style.background = c;
    s.setAttribute('aria-label', `Colour ${i + 1}`);
    s.onclick = () => {
      state.colour = i;
      store.set('colour', i);
      renderMenu();
    };
    cbox.appendChild(s);
  });
  $('random-route').checked = state.random;
  $('daily').checked = state.daily;
  $('dusk').checked = state.dusk;
}

function dots(n, of) {
  let s = '';
  for (let i = 0; i < of; i++) s += `<i class="${i < n ? 'on' : ''}"></i>`;
  return s;
}

$('dusk').onchange = (e) => {
  state.dusk = e.target.checked;
  store.set('dusk', state.dusk);
  startAttract(); // the menu backdrop shows the chosen time of day
};
// random and daily are different routes, so ticking one unticks the other
$('random-route').onchange = (e) => setRoute({ random: e.target.checked, daily: false });
$('daily').onchange = (e) => setRoute({ random: false, daily: e.target.checked });
function setRoute({ random, daily }) {
  Object.assign(state, { random, daily });
  store.set('random', random);
  store.set('daily', daily);
  $('random-route').checked = random;
  $('daily').checked = daily;
}

// ---------- game lifecycle ----------
function disposeGame() {
  if (state.game) {
    state.game.dispose();
    state.game = null;
  }
}

let attractTimer = 0;
function startAttract() {
  clearTimeout(attractTimer);
  attractTimer = setTimeout(() => {
    if (state.mode !== 'menu') return;
    disposeGame();
    state.game = new Game({ renderer, regionId: state.region, vehicleId: 'estate', colour: '#5b6770', attract: true, dusk: state.dusk });
    // skip the first few seconds so the backdrop opens mid-drive
    for (let i = 0; i < 40; i++) state.game.update(0.1, null);
  }, 60);
}

function showScreen(id) {
  introFrom = null;
  for (const s of ['menu', 'pause', 'intro', 'results', 'loading']) $(s).hidden = s !== id;
}

function startGame({ sameSeed = false } = {}) {
  audio.init();
  document.activeElement?.blur(); // so Space (handbrake) can't re-press a menu button
  window.focus(); // when embedded in a frame, make sure key presses come to us
  showScreen('loading');
  state.mode = 'loading';
  setTimeout(() => {
    disposeGame();
    if (!sameSeed || !state.route) {
      // the day is fixed when the run starts, so a run that crosses midnight still posts to its own day
      state.route = state.daily ? dailyKey(state.region) : state.region;
      state.seed = state.random ? Math.floor(Math.random() * 1e6) + 1 : state.daily ? dailySeed(state.route) : undefined;
    }
    const v = VEHICLES[state.vehicle];
    state.game = new Game({
      renderer,
      regionId: state.region,
      vehicleId: state.vehicle,
      colour: v.colors[Math.min(state.colour, v.colors.length - 1)],
      audio,
      hud,
      seed: state.seed,
      autopilot: params.get('auto') === '1',
      forceEncounter: params.get('enc'),
      dusk: state.dusk,
      onOver: (type, summary, sim) => setTimeout(() => showResults(type, summary, sim), type === 'fail' ? 1800 : 3400),
    });
    state.game.mirrorOn = state.mirror;
    hud.reset(state.game.sim);
    hud.show(true);
    showScreen(null);
    state.mode = 'playing';
    state.paused = false;
    // test hook: start partway along the route (scenery checks), skipping encounters already behind
    if (params.get('at')) {
      const sim = state.game.sim;
      sim.player.s = Number(params.get('at'));
      sim.player.d = Number(params.get('d') || sim.player.d);
      sim.encounters = sim.encounters.filter((e) => e.s > sim.player.s + 240);
      state.game.snapCamera();
    }
    // first drive on this device: how to play, before the car moves (dev links with ?play= skip it)
    if (!store.get('introSeen', false) && (!params.has('play') || params.get('intro') === '1')) openIntro('start');
    const ff = Number(params.get('ff') || 0);
    for (let t = 0; t < ff; t += 0.1) state.game.update(0.1, idleInput());
    if (params.get('cam')) while (['chase', 'cab', 'high'][state.game.camIndex] !== params.get('cam')) state.game.cycleCamera();
  }, 40);
}

function showResults(type, summary, sim) {
  if (state.mode !== 'playing') return;
  state.mode = 'results';
  const key = `best.${state.region}.${state.vehicle}`;
  const prev = store.get(key, 0);
  const isBest = type === 'finish' && summary.final > prev;
  const keepBest = ranked() && !state.daily; // local bests are for the fixed routes
  if (isBest && keepBest) store.set(key, summary.final);
  $('res-stars').innerHTML = [0, 1, 2].map((i) => `<span class="${i < summary.stars ? '' : 'off'}">★</span>`).join('');
  $('res-title').textContent = summary.title;
  $('res-sub').textContent =
    type === 'finish'
      ? `${sim.region.title} in the ${sim.vehicle.name.toLowerCase()} · ${fmtTime(sim.time)} · ${Math.round(sim.health)}% condition`
      : `${sim.failReason} Have another go?`;
  $('res-score').textContent = summary.final.toLocaleString('en-GB');
  $('res-best').textContent = state.random
    ? 'Random route: best scores not recorded'
    : state.daily
      ? 'Daily lane: a new one tomorrow'
      : isBest && keepBest
        ? '🏆 New personal best!'
        : prev
          ? `Your best: ${prev.toLocaleString('en-GB')}`
          : '';
  const good = $('res-good');
  const bad = $('res-bad');
  good.innerHTML = '';
  bad.innerHTML = '';
  for (const t of sim.score.entries()) {
    const li = document.createElement('li');
    const s = document.createElement('span');
    s.textContent = t.label + (t.count > 1 ? ` ×${t.count}` : '');
    const b = document.createElement('b');
    b.className = t.points >= 0 ? 'pos' : 'neg';
    b.textContent = (t.points > 0 ? '+' : '') + t.points.toLocaleString('en-GB');
    li.append(s, b);
    (t.points >= 0 ? good : bad).appendChild(li);
  }
  if (!good.children.length) good.innerHTML = '<li><span>Nothing yet. Patience pays!</span></li>';
  if (!bad.children.length) bad.innerHTML = '<li><span>Not a scratch. Impeccable.</span></li>';
  const bonus = $('res-bonus');
  bonus.innerHTML = '';
  for (const bo of summary.bonuses) {
    const li = document.createElement('li');
    const s = document.createElement('span');
    s.textContent = bo.label;
    const b = document.createElement('b');
    b.textContent = '+' + bo.points.toLocaleString('en-GB');
    li.append(s, b);
    bonus.appendChild(li);
  }
  hud.prompt(null);
  showBoard(type, summary, sim);
  updateFeedbackLinks(state, sim, type === 'finish' ? 'finished' : 'run ended');
  showScreen('results');
}

// ---------- world leaderboard ----------
// Only the standard routes and the daily lane are ranked (a random route is different for everyone), and only
// runs the player drove: the test links (autopilot, fast-forward, forced encounter, mid-route start, seed) don't count.
const ranked = () => !state.random && (state.seed == null || state.daily) && !['auto', 'ff', 'enc', 'at', 'seed'].some((p) => params.has(p));
const boardName = (route) => (route.startsWith('daily-') ? `Today’s lane · ${REGIONS[route.split('-')[1]].title}` : REGIONS[route].title);
const worldBest = {}; // route → its top run, or null when the board is empty
async function refreshWorldBest(tries = 3) {
  const got = await Promise.all(
    REGION_ORDER.map(async (id) => {
      const rows = await topScores(id, 1);
      if (rows) worldBest[id] = rows[0] || null;
      return !!rows;
    }),
  );
  fillWorldBest();
  // the very first request can be slow (or the phone briefly offline): try again shortly
  if (got.includes(false) && tries > 1) setTimeout(() => refreshWorldBest(tries - 1), 5000);
}
function fillWorldBest() {
  for (const el of document.querySelectorAll('[data-world]')) {
    const top = worldBest[el.dataset.world];
    el.textContent = top ? `🌍 World best: ${top.score.toLocaleString('en-GB')} · ${top.name}` : top === null ? '🌍 No world best yet' : '';
  }
}

let boardRun = null; // the finished run the player may post
async function showBoard(type, summary, sim) {
  const box = $('board');
  box.hidden = !ranked();
  $('board-post').hidden = true;
  $('board-msg').textContent = '';
  boardRun = null;
  if (!ranked()) return;
  $('board-title').textContent = `World top 10 · ${boardName(state.route)}`;
  const run = type === 'finish' ? { route: state.route, vehicle: state.vehicle, score: summary.final, time: sim.time, condition: sim.health } : null;
  boardRun = run;
  const rows = await renderBoard(state.route);
  if (boardRun !== run) return; // another run finished while this was loading
  if (!rows) {
    box.hidden = true; // leaderboard unreachable: just leave it out
    return;
  }
  if (run && run.score > 0 && (rows.length < 10 || run.score > rows[rows.length - 1].score)) {
    $('board-post').hidden = false;
    $('board-name').value = store.get('boardName', '');
  }
}
async function renderBoard(route, mine) {
  const rows = await topScores(route, 10);
  const list = $('board-list');
  list.innerHTML = '';
  if (!rows) return null;
  for (const r of rows) {
    const li = document.createElement('li');
    const who = document.createElement('span');
    who.className = 'who';
    who.textContent = r.name;
    const car = document.createElement('span');
    car.className = 'car';
    car.textContent = VEHICLES[r.vehicle]?.name || '';
    const b = document.createElement('b');
    b.textContent = r.score.toLocaleString('en-GB');
    li.append(who, car, b);
    if (mine && r.name.toLowerCase() === mine.name.toLowerCase() && r.score === mine.score) li.className = 'me';
    list.appendChild(li);
  }
  $('board-empty').hidden = rows.length > 0;
  return rows;
}
$('board-post').onsubmit = async (e) => {
  e.preventDefault();
  const run = boardRun;
  if (!run) return;
  const name = $('board-name').value.trim().replace(/\s+/g, ' ');
  const problem = nameProblem(name);
  const msg = $('board-msg');
  if (problem) {
    msg.textContent = problem;
    return;
  }
  const btn = $('board-post').querySelector('button');
  btn.disabled = true;
  msg.textContent = 'Posting…';
  const res = await submitScore({ name, ...run });
  btn.disabled = false;
  if (boardRun !== run) return;
  if (res.ok) {
    store.set('boardName', name);
    boardRun = null;
    $('board-post').hidden = true;
    await renderBoard(run.route, { name, score: run.score });
    $('board-title').textContent = `You're #${res.rank} in the world · ${boardName(run.route)}`;
    refreshWorldBest();
  } else {
    msg.textContent = {
      name: 'That name isn’t allowed. Try another.',
      invalid: 'Sorry, this run couldn’t be posted.',
      busy: 'Lots of scores from here in the last hour. Try again later.',
    }[res.reason] || 'Couldn’t reach the leaderboard. Check your connection and try again.';
  }
};

function toMenu() {
  state.mode = 'menu';
  state.paused = false;
  hud.show(false);
  showScreen('menu');
  renderMenu();
  refreshWorldBest();
  updateFeedbackLinks(state, null, 'menu');
  startAttract();
  audio.quiet();
}

function setPaused(p) {
  if (state.mode !== 'playing' || introFrom) return; // the how-to-play card already holds the game
  state.paused = p;
  $('pause').hidden = !p;
  if (p) {
    audio.quiet();
    updateFeedbackLinks(state, state.game.sim, 'paused');
  }
}

// how to play: shown before the first drive, and from the pause menu
let introFrom = null;
function openIntro(from) {
  introFrom = from;
  state.paused = true;
  $('pause').hidden = true;
  $('intro').hidden = false;
  audio.quiet();
}
function closeIntro() {
  if (!introFrom) return;
  $('intro').hidden = true;
  store.set('introSeen', true);
  if (introFrom === 'pause') $('pause').hidden = false;
  else state.paused = false;
  introFrom = null;
  document.activeElement?.blur(); // so Space (handbrake) can't re-press the button
}
$('intro-go').onclick = closeIntro;
$('howto-btn').onclick = () => openIntro('pause');
window.addEventListener('keydown', (e) => introFrom && e.key === 'Enter' && (e.preventDefault(), closeIntro()));

$('go').onclick = () => startGame();
$('again').onclick = () => startGame({ sameSeed: true });
$('menu-btn').onclick = toMenu;
$('resume').onclick = () => setPaused(false);
$('restart').onclick = () => startGame({ sameSeed: true });
$('quit').onclick = toMenu;
$('pause-btn').onclick = () => (introFrom ? closeIntro() : setPaused(!state.paused));
$('opt-hints').checked = state.hints;
$('opt-mirror').checked = state.mirror;
$('opt-sound').checked = state.sound;
$('opt-hints').onchange = (e) => {
  state.hints = hud.hintsOn = e.target.checked;
  store.set('hints', state.hints);
};
$('opt-mirror').onchange = (e) => {
  state.mirror = e.target.checked;
  if (state.game) state.game.mirrorOn = state.mirror;
  store.set('mirror', state.mirror);
};
$('opt-sound').onchange = (e) => {
  state.sound = e.target.checked;
  audio.setMuted(!state.sound);
  store.set('sound', state.sound);
};
document.addEventListener('visibilitychange', () => {
  if (document.hidden) setPaused(true);
});
window.addEventListener('resize', () => {
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  state.game?.resize();
});

// browsers only allow sound after a user gesture
for (const ev of ['pointerdown', 'keydown']) window.addEventListener(ev, () => audio.init(), { passive: true });

const idleInput = () => ({ steer: 0, throttle: 0, brake: 0, handbrake: false, horn: false, wave: false });

// ---------- main loop ----------
let last = performance.now();
let frames = 0;
let loopErrors = 0;
function loop(now) {
  // schedule the next frame first, so one bad frame can never freeze the game
  requestAnimationFrame(loop);
  try {
    frame(now);
  } catch (e) {
    if (loopErrors++ < 3) showError(e.stack || e.message);
  }
}

function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  const inp = input.read();
  if (state.mode === 'playing') {
    if (inp.pause) introFrom ? closeIntro() : setPaused(!state.paused);
    if (inp.mute) {
      state.sound = !state.sound;
      audio.setMuted(!state.sound);
      $('opt-sound').checked = state.sound;
      hud.toast(state.sound ? 'Sound on' : 'Sound off', 'info');
    }
    if (inp.hints) {
      state.hints = hud.hintsOn = !state.hints;
      $('opt-hints').checked = state.hints;
      hud.toast(state.hints ? 'Hints on' : 'Hints off', 'info');
    }
    if (inp.camera && state.game && !state.paused) hud.camLabel(state.game.cycleCamera());
    if (inp.mirror && state.game) {
      state.mirror = state.game.mirrorOn = !state.game.mirrorOn;
      $('opt-mirror').checked = state.mirror;
    }
  }
  const g = state.game;
  if (g) {
    if (state.mode === 'menu' || (state.mode === 'playing' && !state.paused) || state.mode === 'results') {
      g.update(dt, state.mode === 'playing' ? inp : idleInput());
    }
    if (params.has('stats')) {
      renderer.info.autoReset = false;
      renderer.info.reset();
    }
    g.render();
  }
  frames++;
  if (frames === 30) window.__ready = true;
  if (params.has('stats') && frames % 5 === 0 && frames < 60) console.log('render stats', frames, JSON.stringify(renderer.info.render), JSON.stringify(renderer.info.memory));
}

// ---------- boot ----------
async function boot() {
  window.__crsBooted = true;
  renderMenu();
  refreshWorldBest();
  updateFeedbackLinks(state, null, 'menu');
  // the menu's link describes whatever route and vehicle are picked at the moment it's pressed
  for (const ev of ['pointerdown', 'focus']) $('menu').querySelector('[data-feedback]').addEventListener(ev, () => updateFeedbackLinks(state, null, 'menu'));
  requestAnimationFrame(loop);
  // fonts are used in sign textures; give them a moment, but never wait long
  await Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 1500))]);
  if (params.get('play')) {
    const r = params.get('play');
    if (REGIONS[r]) state.region = r;
    const c = params.get('car');
    if (VEHICLES[c]) state.vehicle = c;
    if (params.get('seed')) {
      state.seed = Number(params.get('seed'));
      state.route = state.region; // unranked anyway: keeps the given seed rather than the daily one
      startGame({ sameSeed: true });
    } else startGame();
  } else {
    showScreen('menu');
    startAttract();
  }
}
boot();
window.__crs = state;
window.__crsInput = input; // for the touch-control checks
