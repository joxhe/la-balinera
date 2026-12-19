// Un modelo como página que se maneja: las piezas, las vistas, los modos, las medidas, la velocidad del eje con su
// barra, el botón de pausa, el arrastre para girar la cámara y la rueda para acercar. Sola, la página repite el guion
// de film.js como recorrido automático con el puntero; un clic, arrastre, rueda o tecla le pasa el control a quien la
// visita, y 25 s sin tocar nada devuelven el recorrido.
import {warmComposer} from 'teardown-kit/warm.js';
import {createConsole, DIMS, DISPLAY, VIEWS} from './console.js';
import {createFilm, ss} from './film.js';
import {createStage} from './stage.js';

const W = 1600;
const H = 900;
const IDLE = 25;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const wrap = (d) => ((((d + 180) % 360) + 360) % 360) - 180;

const CSS = `
html,body{background:#F4F2EB;overflow:hidden}
#app{position:absolute!important;inset:auto!important;left:0;top:0;width:${W}px;height:${H}px;transform-origin:0 0}
#gl{touch-action:none;cursor:grab}
#gl.drag{cursor:grabbing}
.bt{pointer-events:auto;cursor:pointer}
.bt:hover{filter:brightness(.97)}
.hit{position:absolute;pointer-events:auto;cursor:ew-resize}
.tourchip{position:absolute;left:800px;top:112px;transform:translateX(-50%);display:flex;align-items:center;gap:7px;height:24px;padding:0 12px;border:1px solid #E4E1D8;border-radius:5px;background:rgba(255,255,255,.95);color:#0E270E;font:700 9px 'JetBrains Mono',monospace;letter-spacing:1.3px;white-space:nowrap;cursor:pointer;pointer-events:auto}
.tourchip i{display:block;width:6px;height:6px;border-radius:50%;background:#4A7417}
.tourchip.on i{animation:blink 1.2s steps(2) infinite}
@keyframes blink{50%{opacity:.15}}
.turn{position:fixed;left:0;right:0;bottom:18px;text-align:center;font:600 12px/1.4 'JetBrains Mono',monospace;letter-spacing:1px;color:#5E635E;text-transform:uppercase;display:none}
@media (orientation:portrait) and (max-width:820px){.turn{display:block}}
`;

export function runLive(MD) {
  const {applyClick, blendOf, camAt, camOf, drawFrame, DURATION, initialState, makeConsoleFrame, makeCursor, rpmOf, setRpm, stateAt, thetaAt, VIEW_FN} = createFilm(MD);
  const PARTS = MD.parts.map((p) => p.key);
  const RPM_MAX = MD.rpmMax;
  const SLOW = MD.slow;
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);
  document.title = `${MD.ref} en 3D · Almacén La Balinera`;
  const app = document.getElementById('app');
  const canvas = document.createElement('canvas');
  canvas.id = 'gl';
  app.appendChild(canvas);
  const st = createStage({canvas, MD});
  const ui = createConsole(app, MD);
  const tourCursor = makeCursor(ui);
  const frameConsole = makeConsoleFrame(ui, st);

  // ------------------------------------------------------------ niveles de calidad (GPU integrada, celulares)
  const TIERS = [
    {samples: 8, shadow: 2048, pr: 2},
    {samples: 4, shadow: 1024, pr: 1.5},
    {samples: 2, shadow: 1024, pr: 1},
  ];
  const light = matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, innerHeight) < 700;
  let tier = light ? 2 : 0;
  let scale = 1;
  const fit = () => {
    scale = Math.min(innerWidth / W, innerHeight / H);
    app.style.transform = `translate(${(innerWidth - W * scale) / 2}px, ${(innerHeight - H * scale) / 2}px) scale(${scale})`;
    st.resize(W, H, clamp((devicePixelRatio || 1) * scale, 0.75, TIERS[tier].pr));
  };
  const applyTier = () => {
    const {pr, ...q} = TIERS[tier];
    void pr;
    st.setQuality(q);
    fit();
  };
  applyTier();
  addEventListener('resize', fit);
  const toStage = (cx, cy) => {
    const r = app.getBoundingClientRect();
    return [(cx - r.left) / scale, (cy - r.top) / scale];
  };
  const tourChip = document.createElement('div');
  tourChip.className = 'tourchip';
  ui.root.appendChild(tourChip);
  const note = document.createElement('div');
  note.className = 'turn';
  note.textContent = 'Gira el celular para ver la consola completa';
  document.body.appendChild(note);

  // ------------------------------------------------------------ estado
  let T = 0;
  let S = initialState();
  let prevView = null;
  let theta = 0;
  let paused = false;
  const off = {az: 0, el: 0, k: 1};
  const cam = {...VIEW_FN.tres(0)};
  let ring = {t: -9, x: 0, y: 0};
  const pulse = (k) => (ring = {t: T, x: ui.spots[k]?.[0] ?? -99, y: ui.spots[k]?.[1] ?? -99});

  // ------------------------------------------------------------ el recorrido
  const AP = {on: true, t0: 0, loop: 0};
  let lastInput = 0;
  const startTour = () => {
    AP.on = true;
    AP.t0 = T;
    AP.loop = 0;
    paused = false;
    Object.assign(off, {az: 0, el: 0, k: 1});
  };
  // al tomar el control, el estado del recorrido pasa a ser el de quien visita (con sus tiempos en el reloj real)
  const takeOver = () => {
    lastInput = T;
    if (!AP.on) return;
    AP.on = false;
    const cyc = (T - AP.t0) % DURATION;
    const shift = T - cyc;
    const s = stateAt(cyc);
    s.viewT += shift;
    s.focusT += shift;
    s.dimT += shift;
    s.sellosT += shift;
    s.rpmT += shift;
    for (const k of DISPLAY) s.display[k].t += shift;
    S = s;
    prevView = null;
  };
  tourChip.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    lastInput = T;
    if (AP.on) takeOver();
    else startTour();
  });
  addEventListener('pointerdown', (e) => {
    if (e.target !== tourChip) takeOver();
  });

  // ------------------------------------------------------------ controles
  const click = (k) => {
    takeOver();
    pulse(k);
    if (VIEWS.includes(k)) {
      prevView = {view: S.view, viewT: S.viewT};
      Object.assign(off, {az: 0, el: 0, k: 1});
    }
    applyClick(S, k, T);
  };
  for (const k of [...PARTS, ...VIEWS, ...DISPLAY]) ui.btn[k].addEventListener('click', () => click(k));
  for (const k of DIMS) ui.btn[`dim_${k}`].addEventListener('click', () => click(`dim_${k}`));
  ui.btn.play.addEventListener('click', () => {
    takeOver();
    pulse('play');
    paused = !paused;
  });
  {
    const d = document.createElement('div');
    d.className = 'hit';
    const {x: x0, w} = ui.SL;
    Object.assign(d.style, {left: `${x0 - 10}px`, top: `${822 - 12}px`, width: `${w + 20}px`, height: '24px'});
    const move = (e) => {
      const [x] = toStage(e.clientX, e.clientY);
      const rpm = Math.round((clamp((x - x0) / w, 0, 1) * RPM_MAX) / 50) * 50;
      setRpm(S, rpm, T - 1.2, rpm); // sin inercia mientras se arrastra
      lastInput = T;
    };
    d.addEventListener('pointerdown', (e) => {
      takeOver();
      paused = false;
      d.setPointerCapture(e.pointerId);
      const up = () => {
        removeEventListener('pointermove', move);
        removeEventListener('pointerup', up);
      };
      addEventListener('pointermove', move);
      addEventListener('pointerup', up);
      move(e);
    });
    ui.root.appendChild(d);
  }
  addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const key = e.key.toLowerCase();
    const map = {1: 'tres', 2: 'frente', 3: 'perfil', 4: 'detalle', e: 'labels', c: 'corte', x: 'desarmar', r: 'xray', g: 'giro'};
    if (map[key]) click(map[key]);
    else if (key === ' ') ui.btn.play.click();
    else return;
    e.preventDefault();
  });
  let drag = null;
  canvas.addEventListener('pointerdown', (e) => {
    drag = {x: e.clientX, y: e.clientY};
    canvas.setPointerCapture(e.pointerId);
    canvas.classList.add('drag');
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag) return;
    off.az -= ((e.clientX - drag.x) / scale) * 0.3;
    off.el = clamp(off.el + ((e.clientY - drag.y) / scale) * 0.2, -20, 70);
    drag = {x: e.clientX, y: e.clientY};
    lastInput = T;
  });
  const endDrag = () => {
    drag = null;
    canvas.classList.remove('drag');
  };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      takeOver();
      off.k = clamp(off.k * Math.exp(e.deltaY * 0.0012), 0.35, 2.2);
    },
    {passive: false},
  );

  // ------------------------------------------------------------ el cuadro
  startTour();
  let last = performance.now();
  const perf = {n: 0, sum: 0, slow: 0, age: 0};
  const frame = (now) => {
    const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
    last = now;
    T += dt;
    if (tier < TIERS.length - 1) {
      perf.age += dt;
      if (perf.age > 0.6) {
        perf.sum += dt;
        perf.n++;
        if (perf.sum >= 0.5 && perf.n >= 6) {
          perf.slow = perf.sum / perf.n > 0.022 ? perf.slow + 1 : 0;
          perf.sum = 0;
          perf.n = 0;
          if (perf.slow >= (perf.age < 6 ? 1 : 2)) {
            tier++;
            applyTier();
            Object.assign(perf, {age: 0, slow: 0});
          }
        }
      }
    }

    let s;
    let bl;
    let tgt;
    let cursor;
    let rpm;
    if (AP.on) {
      const c = T - AP.t0;
      const loop = Math.floor(c / DURATION);
      const cyc = c - loop * DURATION;
      if (loop > AP.loop) AP.loop = loop;
      s = stateAt(cyc);
      bl = blendOf(s, cyc);
      tgt = camAt(cyc, s, bl);
      rpm = rpmOf(s, cyc);
      theta = thetaAt(cyc) + (AP.loop > 0 ? 0 : 0);
      cursor = tourCursor(cyc);
      if (AP.loop > 0 && cyc < 0.8) {
        const end = tourCursor(DURATION - 0.01);
        const k = ss(0, 0.8, cyc);
        cursor = {...cursor, x: end.x + (cursor.x - end.x) * k, y: end.y + (cursor.y - end.y) * k};
      }
    } else {
      if (T - lastInput > IDLE) startTour();
      s = S;
      bl = blendOf(s, T);
      rpm = paused ? 0 : rpmOf(s, T);
      theta += ((rpm / 60) * Math.PI * 2 * dt) / SLOW;
      tgt = camOf(s, prevView, T, bl);
      tgt.az += off.az;
      tgt.el = clamp(tgt.el + off.el, -20, 80);
      tgt.d *= off.k;
      const rk = Math.max(0, 1 - (T - ring.t) / 0.55);
      cursor = {x: -99, y: -99, press: false, ring: rk, ringX: ring.x, ringY: ring.y};
    }
    const k = 1 - Math.exp(-dt / (AP.on ? 0.12 : 0.3));
    cam.az += wrap(tgt.az - cam.az) * k;
    for (const key of ['tx', 'ty', 'tz', 'el', 'd', 'sx', 'sy']) cam[key] += (tgt[key] - cam[key]) * k;
    const pose = drawFrame(st, theta, bl, cam);
    frameConsole(s, {rpm: AP.on ? rpm : paused ? 0 : rpm, pose, bl, cursor, paused: AP.on ? false : paused});
    if (tourChip.classList.contains('on') !== AP.on || !tourChip.firstChild) {
      tourChip.classList.toggle('on', AP.on);
      tourChip.innerHTML = AP.on ? '<i></i>RECORRIDO AUTOMÁTICO · TOCA PARA TOMAR EL CONTROL' : '▶ VOLVER AL RECORRIDO';
    }
    if (!window.SIM_SHOWN) {
      window.SIM_SHOWN = true;
      dispatchEvent(new Event('simframe'));
    }
    requestAnimationFrame(frame);
  };
  warmComposer(st.renderer, st.composer, st.scene, st.camera).then(() => requestAnimationFrame(frame));
  window.LIVE = {st, cam, startTour, takeOver, get tier() {
    return tier;
  }, get T() {
    return T;
  }};
}
