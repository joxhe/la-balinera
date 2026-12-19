// El recorrido de un modelo: el operador lo pone a girar, prende las etiquetas, aísla las piezas de la ficha, muestra
// d y D de frente y B de perfil, lo corta, lo desarma, (le pone los sellos si los tiene) y lo deja girando. Todo es
// función pura del tiempo: el mismo guion mueve la página en vivo cuando nadie la toca y sirve para grabar video.
// createFilm(MD) arma todo para una ficha de modelo.
import * as THREE from 'three';
import {runSim} from 'teardown-kit/runtime.js';
import {createConsole, DISPLAY} from './console.js';
import {poseOf, pulgadas, readoutsOf} from './kin.js';
import {createStage} from './stage.js';

export const D2R = Math.PI / 180;
const smoother = (x) => {
  const u = Math.min(1, Math.max(0, x));
  return u * u * u * (u * (u * 6 - 15) + 10);
};
export const ss = (a, b, t) => smoother((t - a) / (b - a));
const VIEWS = ['tres', 'frente', 'perfil', 'detalle'];

/** Guion por defecto a partir de la ficha: qué piezas aísla, si tiene sellos, a qué velocidades gira. */
export function makeScript(MD) {
  const S = [];
  let t = 0;
  const at = (dt, e) => {
    t += dt;
    S.push({t: +t.toFixed(2), ...e});
  };
  at(0, {click: 'tres'});
  at(0.6, {rpm: MD.rpm});
  at(2.2, {click: 'labels'});
  const focus = MD.tour?.focus ?? [];
  focus.forEach((k, i) => at(i ? 2.4 : 2.6, {click: k}));
  if (focus.length) at(2.2, {click: focus[focus.length - 1]});
  at(0.4, {click: 'labels'});
  at(0.5, {click: 'frente'});
  at(0.7, {click: 'dim_d'});
  at(2.2, {click: 'dim_D'});
  at(2.2, {click: 'perfil'});
  at(0.5, {click: 'dim_B'});
  at(2.1, {click: 'dim_B'});
  at(0.4, {click: 'tres'});
  at(0.6, {click: 'corte'});
  at(3.0, {click: 'corte'});
  at(0.4, {click: 'desarmar'});
  at(3.4, {click: 'desarmar'});
  if (MD.parts.some((p) => p.key === 'sellos')) {
    at(0.6, {click: 'sellos'});
    at(2.0, {rpm: MD.rpmHigh ?? Math.round(MD.rpm * 1.5)});
    at(1.2, {click: 'sellos'});
  } else at(0.6, {rpm: MD.rpmHigh ?? Math.round(MD.rpm * 1.5)});
  at(0.4, {click: 'giro'});
  at(2.6, {rpm: MD.rpm});
  return {SCRIPT: S, DURATION: +(t + 2.4).toFixed(2)};
}

export function createFilm(MD) {
  const {SCRIPT, DURATION} = MD.script ?? makeScript(MD);
  const PARTS = MD.parts.map((p) => p.key);
  const DEFAULTS = {duration: DURATION, fps: 60, theme: 'light', hud: {enabled: false, title: MD.ref, subtitle: ''}, director: {enabled: false}, watermark: ''};

  // ------------------------------------------------------------ el estado: los clics, repetidos en orden
  const initialState = () => ({
    view: 'tres',
    viewT: -9,
    focus: null,
    focusT: -9,
    focusPrev: null,
    display: Object.fromEntries(DISPLAY.map((k) => [k, {on: 0, t: -9}])),
    dim: null,
    dimT: -9,
    dimPrev: null,
    sellos: 0,
    sellosT: -9,
    rpm: 0,
    rpmFrom: 0,
    rpmT: -9,
  });
  function applyClick(s, key, T) {
    if (VIEWS.includes(key)) {
      s.view = key;
      s.viewT = T;
    } else if (key === 'sellos') {
      s.sellos = s.sellos ? 0 : 1;
      s.sellosT = T;
    } else if (PARTS.includes(key)) {
      s.focusPrev = s.focus;
      s.focus = s.focus === key ? null : key;
      s.focusT = T;
    } else if (DISPLAY.includes(key)) {
      s.display[key] = {on: s.display[key].on ? 0 : 1, t: T};
    } else if (key.startsWith('dim_')) {
      const k = key.slice(4);
      s.dimPrev = s.dim;
      s.dim = s.dim === k ? null : k;
      s.dimT = T;
    }
  }
  const rpmOf = (s, T) => s.rpmFrom + (s.rpm - s.rpmFrom) * ss(s.rpmT, s.rpmT + 1.2, T);
  function setRpm(s, rpm, T, now = s.rpm) {
    s.rpmFrom = now;
    s.rpm = rpm;
    s.rpmT = T;
  }
  const stateAt = (t) => {
    const s = initialState();
    for (const e of SCRIPT) {
      if (e.t > t) break;
      if (e.click) applyClick(s, e.click, e.t);
      if (e.rpm !== undefined) setRpm(s, e.rpm, e.t, rpmOf(s, e.t));
    }
    return s;
  };
  const eased = (on, t0, T, dur = 0.7) => {
    const k = ss(t0, t0 + dur, T);
    return on ? k : 1 - k;
  };
  function blendOf(s, T) {
    const disp = (k, dur) => eased(s.display[k].on, s.display[k].t, T, dur);
    const fK = ss(s.focusT, s.focusT + 0.5, T);
    const focus = s.focus ?? (fK < 1 ? s.focusPrev : null);
    const focusK = s.focus ? fK : 1 - fK;
    const dK = ss(s.dimT, s.dimT + 0.45, T);
    return {
      focus,
      focusK: focus ? focusK : 0,
      labels: disp('labels', 0.5),
      corte: disp('corte', 0.1),
      explode: disp('desarmar', 1.0),
      xray: disp('xray', 0.6),
      giro: disp('giro', 0.8),
      sellos: eased(s.sellos, s.sellosT, T, 0.3),
      dim: s.dim ?? (dK < 1 ? s.dimPrev : null),
      dimK: s.dim ? dK : 1 - dK,
    };
  }

  // ------------------------------------------------------------ el ángulo del eje en el guion (integrado una vez)
  const DT = 1 / 240;
  const THETA = [0];
  {
    let th = 0;
    for (let i = 1; i * DT <= DURATION + 1; i++) {
      const t = (i - 0.5) * DT;
      th += ((rpmOf(stateAt(t), t) / 60) * Math.PI * 2 * DT) / MD.slow;
      THETA.push(th);
    }
  }
  const thetaAt = (t) => {
    const u = Math.max(0, Math.min(THETA.length - 2, t / DT));
    const i = Math.floor(u);
    return THETA[i] + (THETA[i + 1] - THETA[i]) * (u - i);
  };

  // ------------------------------------------------------------ vistas (grados, unidades de escena)
  const k = MD.camScale ?? MD.size / 2.6;
  const VIEW_FN = {
    tres: (u) => ({tx: 0, ty: -0.15 * k, tz: MD.camZ ?? 0, az: 36 + 2 * u, el: 15, d: 18.5 * k, sx: 0, sy: -20}),
    frente: (u) => ({tx: 0, ty: 0, tz: MD.camZ ?? 0, az: 0.6 * Math.sin(u * 0.5), el: 1, d: 17 * k, sx: 0, sy: -20}),
    perfil: (u) => ({tx: 0, ty: 0.2 * k, tz: MD.camZ ?? 0, az: 90, el: 4 + 0.6 * Math.sin(u * 0.5), d: 20 * k, sx: 0, sy: -10}),
    detalle: (u) => ({tx: 0.9 * k, ty: 1.1 * k, tz: (MD.camZ ?? 0) + 0.4 * k, az: 26 + 2.4 * u, el: 24, d: 8 * k, sx: 0, sy: -20}),
    ...(MD.views ?? {}),
  };
  const blend = (a, b, kk) => {
    const o = {};
    for (const key in b) o[key] = key === 'az' ? a.az + ((((b.az - a.az + 540) % 360) - 180) * kk) : a[key] + (b[key] - a[key]) * kk;
    return o;
  };
  function camOf(s, prev, T, bl) {
    const cur = VIEW_FN[s.view](T - s.viewT);
    let o = cur;
    if (prev) {
      const kk = ss(s.viewT, s.viewT + 1.4, T);
      if (kk < 1) o = blend(VIEW_FN[prev.view](T - prev.viewT), cur, kk);
    }
    o = {...o, d: o.d * (1 + (MD.explodeZoom ?? 0.38) * bl.explode)};
    if (bl.giro > 0) o.az += 12 * Math.max(0, T - s.display.giro.t) * bl.giro;
    return o;
  }
  const VIEW_CLICKS = SCRIPT.filter((e) => VIEWS.includes(e.click));
  const camAt = (t, s, bl) => {
    const i = VIEW_CLICKS.filter((e) => e.t <= t).length - 1;
    const prev = i > 0 ? {view: VIEW_CLICKS[i - 1].click, viewT: VIEW_CLICKS[i - 1].t} : null;
    return camOf(s, prev, t, bl);
  };

  // ------------------------------------------------------------ el puntero del operador
  const REST = [[860, 470], [760, 430], [940, 520], [820, 390]];
  function makeCursor(ui) {
    const EV = SCRIPT.filter((e) => e.t > 0).map((e) => ({t: e.t, spot: e.click ? ui.spots[e.click] : ui.slider(e.rpm / MD.rpmMax)}));
    const WP = [[0, 900, 600]];
    EV.forEach((e, i) => {
      WP.push([e.t - 0.16, ...e.spot], [e.t + 0.22, ...e.spot]);
      WP.push([e.t + 1.4, ...REST[i % REST.length]]);
    });
    WP.sort((a, b) => a[0] - b[0]);
    return (t) => {
      let i = 0;
      while (i < WP.length - 2 && t > WP[i + 1][0]) i++;
      const [t0, x0, y0] = WP[i];
      const [t1, x1, y1] = WP[i + 1];
      const kk = ss(t0, t1, t);
      const len = Math.hypot(x1 - x0, y1 - y0);
      const bow = Math.sin(Math.PI * kk) * Math.min(24, len * 0.07);
      let press = false;
      let ring = 0;
      let rx = 0;
      let ry = 0;
      for (const e of EV) {
        if (t >= e.t - 0.07 && t < e.t + 0.09) press = true;
        if (t >= e.t && t < e.t + 0.55) {
          ring = 1 - (t - e.t) / 0.55;
          [rx, ry] = e.spot;
        }
      }
      return {x: x0 + (x1 - x0) * kk + (len ? (-(y1 - y0) / len) * bow : 0), y: y0 + (y1 - y0) * kk + (len ? ((x1 - x0) / len) * bow : 0), press, ring, ringX: rx, ringY: ry};
    };
  }

  // ------------------------------------------------------------ etiquetas
  function makeLabels(st) {
    return (pose, bl) => {
      const pts = [];
      for (const L of MD.labels) {
        if (L.when && !L.when(bl)) continue;
        const o = Math.max(bl.labels, L.part === bl.focus ? bl.focusK : 0);
        if (o < 0.02) continue;
        const q = L.at(pose, bl.explode);
        const at = st.project(q.x, q.y, q.z);
        if (!at || at[0] < 330 || at[0] > 1290 || at[1] < 110 || at[1] > 740) continue;
        pts.push({L, at, o});
      }
      const left = pts.filter((x) => x.at[0] < 800).sort((a, b) => a.at[1] - b.at[1]);
      const right = pts.filter((x) => x.at[0] >= 800).sort((a, b) => a.at[1] - b.at[1]);
      const out = [];
      const stack = (col, x, w) => {
        let y = 150;
        for (const c of col) {
          y = Math.max(y, Math.min(700, c.at[1] - 10));
          out.push({name: c.L.name, sub: c.L.sub, at: c.at, label: [x, y], w, o: c.o});
          y += 38;
        }
      };
      stack(left, 336, 200);
      stack(right, 1094, 200);
      return out;
    };
  }

  // ------------------------------------------------------------ cotas proyectadas
  function makeDims(st) {
    const P = (x, y, z) => st.project(x, y, z);
    const G = MD.dimGeo;
    return (bl) => {
      if (!bl.dim || bl.dimK < 0.02) return [];
      const key = bl.dim;
      const info = {letter: MD.dims[key].letter, mm: MD.dims[key].mm, inch: pulgadas(MD.dims[key].mm), o: bl.dimK};
      const zf = (G.zFront + 0.01) + (G.zFrontExplode ?? 0) * bl.explode;
      if (key === 'd') return [{...info, a: P(0, -G.bore, G.zBore ?? zf), b: P(0, G.bore, G.zBore ?? zf), ext: [], label: P(0, 0, G.zBore ?? zf)}];
      if (key === 'D' && G.L) {
        // largo total (chumaceras): cota horizontal debajo de la base
        const h = G.L / 2;
        const y = G.yL;
        const z = G.zL ?? zf;
        return [
          {
            ...info,
            a: P(-h, y, z),
            b: P(h, y, z),
            ext: [
              [P(-h, G.yLFrom, z), P(-h, y - 0.25 * k, z)],
              [P(h, G.yLFrom, z), P(h, y - 0.25 * k, z)],
            ],
            label: P(0, y, z),
            anchor: '-50%, 10px',
          },
        ];
      }
      if (key === 'D') {
        const x = G.od + 0.55 * k;
        const z = G.zOd ?? zf;
        return [
          {
            ...info,
            a: P(x, -G.od, z),
            b: P(x, G.od, z),
            ext: [
              [P(0, G.od, z), P(x + 0.25 * k, G.od, z)],
              [P(0, -G.od, z), P(x + 0.25 * k, -G.od, z)],
            ],
            label: P(x + 0.35 * k, 0, z),
            anchor: '8px, -50%',
          },
        ];
      }
      const y = (G.topB ?? G.od) + 0.6 * k;
      return [
        {
          ...info,
          a: P(0, y, G.zBack),
          b: P(0, y, G.zFront),
          ext: [
            [P(0, G.topFront ?? G.od, G.zFront), P(0, y + 0.3 * k, G.zFront)],
            [P(0, G.topBack ?? G.od, G.zBack), P(0, y + 0.3 * k, G.zBack)],
          ],
          label: P(0, y, G.zFront),
          anchor: 'calc(-100% - 14px), -50%',
        },
      ];
    };
  }

  function makeConsoleFrame(ui, st) {
    const labels = makeLabels(st);
    const dims = makeDims(st);
    return (s, x) => {
      ui.update({
        ro: readoutsOf(MD.kin, x.rpm, MD.dmRace),
        theta: x.pose.inner,
        cage: x.pose.cage,
        view: s.view,
        part: s.focus,
        sellos: s.sellos,
        display: Object.fromEntries(DISPLAY.map((kk) => [kk, s.display[kk].on])),
        dim: s.dim,
        paused: x.paused ?? false,
        rpmK: Math.min(1, x.rpm / MD.rpmMax),
        callouts: labels(x.pose, x.bl),
        dims: dims(x.bl),
        cursor: x.cursor,
      });
    };
  }

  /** Pone el modelo en pose y dibuja el cuadro. */
  function drawFrame(st, theta, bl, cam) {
    const pose = poseOf(MD.kin, theta);
    st.frame(
      {theta, pose, focus: bl.focus, focusK: bl.focusK, section: bl.corte > 0.5, xray: bl.xray, explode: bl.explode, sellos: bl.sellos},
      {...cam, az: cam.az * D2R, el: cam.el * D2R},
    );
    return pose;
  }

  function makeFilm() {
    return async ({canvas, capture}) => {
      const st = createStage({canvas, MD});
      const resize = () => st.resize(1600, 900, capture ? devicePixelRatio || 1 : Math.min(devicePixelRatio || 1, 2));
      resize();
      const ui = createConsole(document.getElementById('app'), MD);
      const cursorAt = makeCursor(ui);
      const frame = makeConsoleFrame(ui, st);
      return {
        resize,
        render(t) {
          const s = stateAt(t);
          const bl = blendOf(s, t);
          const cam = camAt(t, s, bl);
          const pose = drawFrame(st, thetaAt(t), bl, cam);
          frame(s, {rpm: rpmOf(s, t), pose, bl, cursor: cursorAt(t)});
          return {};
        },
      };
    };
  }

  return {
    SCRIPT,
    DURATION,
    DEFAULTS,
    VIEW_FN,
    initialState,
    applyClick,
    setRpm,
    rpmOf,
    stateAt,
    blendOf,
    thetaAt,
    camOf,
    camAt,
    makeCursor,
    makeConsoleFrame,
    drawFrame,
    run: () => runSim(DEFAULTS, makeFilm()),
  };
}

export const V3 = THREE.Vector3;
export const polar = (r, a, z) => new THREE.Vector3(r * Math.cos(a), r * Math.sin(a), z);
