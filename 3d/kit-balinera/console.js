// La consola de un modelo a 1600 × 900, con los colores del brand book de La Balinera: el sello verde bosque con la
// referencia, las medidas que se tocan para verlas en el modelo, las lecturas en movimiento (jaula, elementos,
// frecuencias), las piezas, las vistas, los modos, la velocidad del eje y las etiquetas con su línea hasta la pieza.
// Todo el texto sale de la ficha del modelo (modelos/*.js). update(s) redibuja lo vivo a partir del estado del cuadro.
import {fmt, fmtMm, pulgadas} from './kin.js';

export const C = {ink: '#0E270E', text: '#212421', mute: '#5E635E', faint: '#D6D3C9', line: '#E4E1D8', panel: 'rgba(255,255,255,.94)', acc: '#4A7417', accL: '#A3C46B', marfil: '#F4F2EB'};
export const VIEWS = ['tres', 'frente', 'perfil', 'detalle'];
export const VIEW_LABEL = {tres: 'TRES CUARTOS', frente: 'FRENTE', perfil: 'PERFIL', detalle: 'DETALLE'};
export const DISPLAY = ['labels', 'corte', 'desarmar', 'xray', 'giro'];
export const DISPLAY_LABEL = {labels: 'ETIQUETAS', corte: 'CORTE', desarmar: 'DESARMAR', xray: 'RAYOS X', giro: 'GIRO'};
export const DIMS = ['d', 'D', 'B'];
export const waRef = (ref) => 'https://wa.me/573015730373?text=' + encodeURIComponent(`Hola, necesito cotizar la referencia ${ref}`);

const CSS = `
#app{font-family:Inter,system-ui,sans-serif;color:${C.text};-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums}
.ui{position:absolute;inset:0;pointer-events:none}
.mo{font-family:'JetBrains Mono',ui-monospace,monospace}
.cp{position:absolute;background:${C.panel};border:1px solid ${C.line};border-radius:8px;box-shadow:0 2px 12px rgba(14,39,14,.06)}
.ph{position:absolute;display:flex;align-items:center;gap:9px;font:700 10.5px 'JetBrains Mono',monospace;letter-spacing:1.8px;color:${C.ink}}
.ph i{display:block;width:3px;height:13px;background:${C.acc}}
.pn{position:absolute;font:500 9.5px 'JetBrains Mono',monospace;color:${C.mute};letter-spacing:1px}
.sm{font:600 9px 'JetBrains Mono',monospace;letter-spacing:1.5px;color:${C.mute};text-transform:uppercase;white-space:nowrap}
.bt{position:absolute;height:23px;padding:0 10px;display:flex;align-items:center;justify-content:center;border:1px solid ${C.faint};border-radius:5px;background:#fff;font:700 9.4px 'JetBrains Mono',monospace;letter-spacing:1.2px;color:${C.ink};white-space:nowrap}
.dimrow{position:absolute;display:flex;align-items:center;gap:12px;padding:0 12px;border:1px solid ${C.line};border-radius:6px;background:#fff}
.dimrow b{font:800 24px Inter,sans-serif;color:${C.acc};width:22px;text-align:center}
.dimrow .n{font:700 9px 'JetBrains Mono',monospace;letter-spacing:1.3px;color:${C.ink}}
.dimrow .s{font:500 8.6px 'JetBrains Mono',monospace;letter-spacing:.8px;color:${C.mute};margin-top:3px;line-height:1.3;white-space:normal}
.dimrow > div:nth-child(2){flex:1;min-width:0}
.dimrow .v{flex:none;margin-left:auto;text-align:right;font:700 15px Inter,sans-serif;color:${C.text}}
.dimrow .v span{display:block;font:600 9.5px 'JetBrains Mono',monospace;color:${C.mute};margin-top:2px}
.call{position:absolute;white-space:nowrap}
.call b{display:flex;align-items:center;gap:6px;font:700 10px 'JetBrains Mono',monospace;letter-spacing:1.3px;color:${C.ink}}
.call b i{display:block;width:7px;height:7px;background:${C.acc};border-radius:1px}
.call span{display:block;font:500 8.4px 'JetBrains Mono',monospace;letter-spacing:1.1px;color:${C.mute};margin-top:2px}
.cta{position:absolute;display:flex;align-items:center;gap:10px;height:42px;padding:0 18px;border-radius:7px;background:${C.ink};color:${C.marfil};font:700 11px 'JetBrains Mono',monospace;letter-spacing:1.4px;text-decoration:none;pointer-events:auto}
.cta:hover{background:#1C3D1C}
.cur{position:absolute;left:0;top:0;z-index:50;filter:drop-shadow(0 1px 2px rgba(0,0,0,.3))}
.ring{position:absolute;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;border:1.5px solid ${C.acc};opacity:0;z-index:49}
`;
const el = (h) => {
  const d = document.createElement('div');
  d.innerHTML = h.trim();
  return d.firstElementChild;
};
const WA_ICON = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88M20.46 3.49A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.42Z"/></svg>`;

export function createConsole(app, MD) {
  const PARTS = MD.parts.map((p) => p.key);
  const PART_LABEL = Object.fromEntries(MD.parts.map((p) => [p.key, p.label]));
  const DIM_INFO = MD.dims;
  const RPM_MAX = MD.rpmMax;
  const WA = waRef(MD.ref);
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);
  const ui = el(`<div class="ui"></div>`);
  app.appendChild(ui);
  const add = (h) => {
    const n = el(h);
    ui.appendChild(n);
    return n;
  };
  const panel = (x, y, w, h, title, n) => {
    add(`<div class="cp" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></div>`);
    add(`<div class="ph" style="left:${x + 14}px;top:${y + 13}px"><i></i>${title}</div>`);
    add(`<div class="pn" style="right:${1600 - x - w + 14}px;top:${y + 15}px">${n}</div>`);
  };
  const btn = {};

  // ------------------------------------------------------------ encabezado
  add(`<div style="position:absolute;left:0;top:0;width:160px;height:89px;background:${C.ink}"></div>`);
  add(`<svg style="position:absolute;left:24px;top:24px" width="40" height="40" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="none" stroke="${C.accL}" stroke-width="2.2"/><circle cx="20" cy="20" r="7" fill="none" stroke="${C.accL}" stroke-width="2.2"/>${Array.from({length: 8}, (_, i) => {
    const a = (i / 8) * Math.PI * 2;
    return `<circle cx="${(20 + 12.5 * Math.cos(a)).toFixed(2)}" cy="${(20 + 12.5 * Math.sin(a)).toFixed(2)}" r="2.6" fill="${C.marfil}"/>`;
  }).join('')}</svg>`);
  add(`<div style="position:absolute;left:74px;top:${MD.ref.length > 6 ? 34 : 30}px;color:${C.marfil};font-size:${MD.ref.length > 6 ? 15 : 23}px;font-weight:800;letter-spacing:-.4px">${MD.ref}</div>`);
  add(`<div class="sm" style="position:absolute;left:182px;top:21px;letter-spacing:2.4px;color:${C.acc}">${MD.kicker ?? 'ALMACÉN LA BALINERA · CATÁLOGO TÉCNICO'}</div>`);
  add(`<div style="position:absolute;left:181px;top:36px;font-size:33px;font-weight:800;letter-spacing:-.8px;line-height:1;color:${C.ink}">${MD.title} <span style="color:${C.acc};font-weight:400">/</span></div>`);
  add(`<div class="mo" style="position:absolute;left:182px;top:76px;font-size:11px;letter-spacing:2px;color:${C.mute}">${MD.subtitle}</div>`);
  add(`<a class="cta" href="${WA}" target="_top" rel="noopener" style="right:28px;top:26px">${WA_ICON}COTIZAR ${MD.ref}</a>`);

  // ------------------------------------------------------------ 01 medidas
  panel(28, 116, 282, 262, 'MEDIDAS', '01');
  DIMS.forEach((k, i) => {
    const y = 152 + i * 52;
    const info = DIM_INFO[k];
    btn[`dim_${k}`] = add(`<div class="dimrow bt" style="left:42px;top:${y}px;width:254px;height:44px;justify-content:flex-start;padding:0 12px"><b>${info.letter}</b><div><div class="n">${info.name}</div><div class="s">${info.note.toUpperCase()}</div></div><div class="v">${fmtMm(info.mm)} mm<span>${pulgadas(info.mm)}</span></div></div>`);
  });
  add(`<div class="mo" style="position:absolute;left:42px;top:312px;width:254px;font-size:9px;line-height:1.6;color:${C.mute};letter-spacing:.5px">Toca una medida para verla sobre el rodamiento. Pulgadas aproximadas al 1/32″.</div>`);
  add(`<div style="position:absolute;left:42px;top:350px;width:254px;height:1px;background:${C.line}"></div>`);
  add(`<div class="sm" style="position:absolute;left:42px;top:358px">${MD.dimsNote}</div>`);

  // ------------------------------------------------------------ 02 en movimiento
  panel(28, 392, 282, 336, 'EN MOVIMIENTO', '02');
  const rpmBig = add(`<div style="position:absolute;left:42px;top:428px;font-size:38px;font-weight:800;letter-spacing:-1px;color:${C.ink};line-height:1"></div>`);
  add(`<div class="sm" style="position:absolute;left:43px;top:472px">${MD.rpmLabel ?? 'RPM DEL EJE · ARO INTERIOR'}</div>`);
  const dial = add(`<svg style="position:absolute;left:226px;top:424px" width="70" height="70"></svg>`);
  add(`<div style="position:absolute;left:42px;top:496px;width:254px;height:1px;background:${C.line}"></div>`);
  const rows = [
    ['jaula', 'JAULA', 'rpm'],
    ['spin', `GIRO DE CADA ${MD.element.singular}`, 'rpm'],
    ['bpfo', `PASO DE ${MD.element.plural} · ${MD.races?.outer ?? 'ARO EXT.'}`, 'Hz'],
    ['bpfi', `PASO DE ${MD.element.plural} · ${MD.races?.inner ?? 'ARO INT.'}`, 'Hz'],
    ['vel', 'VELOCIDAD EN LA PISTA', 'm/s'],
  ].map(([k, n, u], i) => {
    const y = 508 + i * 30;
    add(`<div class="sm" style="position:absolute;left:42px;top:${y + 3}px">${n}</div>`);
    const v = add(`<div style="position:absolute;right:${1600 - 296}px;top:${y}px;font-size:14px;font-weight:700;color:${C.text}"></div>`);
    add(`<div class="mo" style="position:absolute;right:${1600 - 296}px;top:${y + 16}px;font-size:8px;color:${C.mute};letter-spacing:1px">${u}</div>`);
    return [k, v];
  });
  const rowV = Object.fromEntries(rows);
  add(`<div class="mo" style="position:absolute;left:42px;top:664px;width:254px;font-size:9px;line-height:1.6;color:${C.mute};letter-spacing:.5px">${MD.kinNote} El modelo gira ${MD.slow} veces más lento para que se vea.</div>`);

  // ------------------------------------------------------------ 03 piezas, 04 vistas, 05 modo
  const btnRow = (keys, labels, x0, y, wmax = 230) => {
    let x = x0;
    let yy = y;
    for (const k of keys) {
      const w = Math.round(labels[k].length * 7.2 + 22);
      if (x + w > x0 + wmax) {
        x = x0;
        yy += 31;
      }
      btn[k] = add(`<div class="bt" style="left:${x}px;top:${yy}px;width:${w}px">${labels[k]}</div>`);
      x += w + 6;
    }
  };
  panel(1313, 116, 258, 138, 'PIEZAS', '03');
  btnRow(PARTS, PART_LABEL, 1327, 153);
  panel(1313, 268, 258, 107, 'VISTAS', '04');
  btnRow(VIEWS, VIEW_LABEL, 1327, 305);
  panel(1313, 389, 258, 107, 'MODO', '05');
  btnRow(DISPLAY, DISPLAY_LABEL, 1327, 426);
  panel(1313, 510, 258, 218, `SOBRE EL ${MD.ref}`, '06');
  add(`<div class="mo" style="position:absolute;left:1327px;top:546px;width:232px;font-size:9.6px;line-height:1.75;color:#3F443F">${MD.about}</div>`);
  add(`<div style="position:absolute;left:1327px;top:650px;width:232px;height:1px;background:${C.line}"></div>`);
  MD.facts.forEach(([v, n], i) => {
    const x = 1327 + i * 80;
    if (i) add(`<div style="position:absolute;left:${x - 8}px;top:660px;width:1px;height:46px;background:${C.line}"></div>`);
    add(`<div style="position:absolute;left:${x}px;top:662px;font-size:20px;font-weight:800;color:${C.ink}">${v}</div>`);
    add(`<div class="sm" style="position:absolute;left:${x}px;top:690px">${n}</div>`);
  });
  add(`<div class="mo" style="position:absolute;left:1327px;top:706px;font-size:8.4px;color:${C.mute};letter-spacing:.6px">${MD.factsNote}</div>`);

  // ------------------------------------------------------------ 07 velocidad del eje
  panel(430, 752, 740, 108, 'VELOCIDAD DEL EJE', '07');
  btn.play = add(`<div class="bt" style="left:445px;top:795px;width:44px;height:44px;border-radius:50%;border:none;background:${C.ink};color:${C.marfil};font-size:15px"></div>`);
  add(`<div class="sm" style="position:absolute;left:506px;top:791px">0 RPM</div>`);
  add(`<div class="sm" style="position:absolute;right:${1600 - 1010}px;top:791px">${fmt(RPM_MAX)} RPM</div>`);
  const phase = add(`<div class="mo" style="position:absolute;left:506px;width:504px;top:790px;text-align:center;font-size:9.6px;font-weight:700;letter-spacing:1.6px;color:${C.acc}"></div>`);
  const SL = {x: 508, w: 504};
  add(`<div style="position:absolute;left:${SL.x}px;top:820px;width:${SL.w}px;height:4px;background:#ECE9DF;border-radius:2px"></div>`);
  const slFill = add(`<div style="position:absolute;left:${SL.x}px;top:820px;height:4px;background:${C.acc};border-radius:2px"></div>`);
  const slKnob = add(`<div style="position:absolute;top:814px;width:16px;height:16px;margin-left:-8px;border-radius:50%;background:#fff;border:2px solid ${C.acc};box-sizing:border-box"></div>`);
  const mark = add(`<div class="mo" style="position:absolute;top:834px;font-size:8.6px;color:${C.mute};letter-spacing:.8px;transform:translateX(-50%);white-space:nowrap">${MD.motorNote}</div>`);
  mark.style.left = `${SL.x + (MD.rpm / RPM_MAX) * SL.w}px`;
  add(`<div style="position:absolute;left:${SL.x + (MD.rpm / RPM_MAX) * SL.w}px;top:826px;width:1px;height:7px;background:${C.mute}"></div>`);
  add(`<div class="sm" style="position:absolute;left:1029px;top:796px">CÁMARA LENTA</div>`);
  add(`<div style="position:absolute;left:1029px;top:812px;font-size:22px;font-weight:800;color:${C.ink}">1 : ${MD.slow}</div>`);

  // ------------------------------------------------------------ pie
  add(`<div class="sm" style="position:absolute;left:27px;top:882px;letter-spacing:2px">${MD.footer}</div>`);
  add(`<div class="sm" style="position:absolute;right:28px;top:882px;letter-spacing:2px">LA BALINERA · SINCELEJO <span style="color:${C.acc}">//////</span></div>`);

  // ------------------------------------------------------------ cotas, etiquetas, puntero
  const dimSvg = add(`<svg style="position:absolute;inset:0;overflow:visible" width="1600" height="900"></svg>`);
  const dimTxt = add(`<div style="position:absolute;inset:0"></div>`);
  const callSvg = add(`<svg style="position:absolute;inset:0;overflow:visible" width="1600" height="900"></svg>`);
  const callG = add(`<div style="position:absolute;inset:0"></div>`);
  const ring = add(`<div class="ring"></div>`);
  const cur = add(`<div class="cur"><svg width="22" height="22" viewBox="0 0 34 34"><path d="M4 3 L30 13.5 L17.5 17.5 L13.5 30 Z" fill="#111" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/></svg></div>`);
  const centre = (n) => {
    const r = n.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  };
  const spots = Object.fromEntries(Object.entries(btn).map(([k, n]) => [k, centre(n)]));
  const pointer = (c) => {
    cur.style.display = c.x < 0 ? 'none' : 'block';
    cur.style.transform = `translate(${(c.x - 3).toFixed(2)}px, ${(c.y - 2).toFixed(2)}px) scale(${c.press ? 0.88 : 1})`;
    ring.style.left = `${c.ringX}px`;
    ring.style.top = `${c.ringY}px`;
    ring.style.opacity = String(c.ring * 0.85);
    ring.style.transform = `scale(${(0.35 + 0.9 * (1 - c.ring)).toFixed(3)})`;
  };
  const arrow = (x, y, ang) => {
    const a = 0.45;
    const L = 9;
    const p1 = [x - L * Math.cos(ang - a), y - L * Math.sin(ang - a)];
    const p2 = [x - L * Math.cos(ang + a), y - L * Math.sin(ang + a)];
    return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}L${p1[0].toFixed(1)} ${p1[1].toFixed(1)}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}Z" fill="${C.acc}"/>`;
  };

  return {
    spots,
    btn,
    root: ui,
    SL,
    PARTS,
    slider: (k) => [SL.x + k * SL.w, 822],
    update(s) {
      const r = s.ro;
      rpmBig.textContent = fmt(Math.round(r.rpm));
      rowV.jaula.textContent = fmt(Math.round(r.cage));
      rowV.spin.textContent = fmt(Math.round(r.ballSpin));
      rowV.bpfo.textContent = fmt(r.bpfo, 1);
      rowV.bpfi.textContent = fmt(r.bpfi, 1);
      rowV.vel.textContent = fmt(r.vInner, 2);
      // el dial: aguja del eje (verde bosque) y de la jaula (musgo), con su giro real en el modelo
      {
        const n = (ang, len, col, w) => {
          const x = 35 + len * Math.sin(ang);
          const y = 35 - len * Math.cos(ang);
          return `<line x1="35" y1="35" x2="${x.toFixed(2)}" y2="${y.toFixed(2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
        };
        let h = `<circle cx="35" cy="35" r="32" fill="#fff" stroke="${C.line}" stroke-width="1.2"/>`;
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2;
          h += `<line x1="${(35 + 27 * Math.sin(a)).toFixed(2)}" y1="${(35 - 27 * Math.cos(a)).toFixed(2)}" x2="${(35 + 31 * Math.sin(a)).toFixed(2)}" y2="${(35 - 31 * Math.cos(a)).toFixed(2)}" stroke="${C.faint}" stroke-width="1.2"/>`;
        }
        h += n(s.theta, 26, C.ink, 2.6) + n(s.cage, 19, C.accL, 3.2) + `<circle cx="35" cy="35" r="3.2" fill="${C.ink}"/>`;
        h += `<text x="35" y="56" text-anchor="middle" font-size="6.5" font-family="JetBrains Mono" letter-spacing=".6" fill="${C.mute}">EJE · JAULA</text>`;
        dial.innerHTML = h;
      }
      // botones
      const onBtn = (k, on) => {
        const b = btn[k];
        if (!b) return;
        b.style.background = on ? C.ink : '#fff';
        b.style.color = on ? C.marfil : C.ink;
        b.style.borderColor = on ? C.ink : C.faint;
      };
      for (const k of PARTS) onBtn(k, s.part === k || (k === 'sellos' && s.sellos));
      for (const k of VIEWS) onBtn(k, s.view === k);
      for (const k of DISPLAY) onBtn(k, !!s.display[k]);
      for (const k of DIMS) {
        const b = btn[`dim_${k}`];
        const on = s.dim === k;
        b.style.borderColor = on ? C.acc : C.line;
        b.style.background = on ? '#EEF3E4' : '#fff';
      }
      btn.play.innerHTML = s.paused ? '▶' : '❚❚';
      phase.textContent = s.paused ? 'EN PAUSA' : `${fmt(Math.round(r.rpm))} RPM · LA JAULA A ${fmt(Math.round(r.cage))} RPM`;
      slFill.style.width = `${(s.rpmK * SL.w).toFixed(1)}px`;
      slKnob.style.left = `${(SL.x + s.rpmK * SL.w).toFixed(1)}px`;
      // cotas sobre el modelo
      {
        let h = '';
        let t = '';
        for (const d of s.dims) {
          if (d.o < 0.02 || !d.a || !d.b) continue;
          const o = d.o.toFixed(2);
          for (const [p, q] of d.ext) if (p && q) h += `<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" stroke="${C.acc}" stroke-width="1" stroke-dasharray="4 3" opacity="${o}"/>`;
          const [ax, ay] = d.a;
          const [bx, by] = d.b;
          const ang = Math.atan2(by - ay, bx - ax);
          h += `<g opacity="${o}"><line x1="${ax.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${C.acc}" stroke-width="1.8"/>${arrow(bx, by, ang)}${arrow(ax, ay, ang + Math.PI)}</g>`;
          const [lx, ly] = d.label;
          t += `<div style="position:absolute;left:${lx.toFixed(1)}px;top:${ly.toFixed(1)}px;transform:translate(${d.anchor ?? '-50%, -50%'});opacity:${o};padding:6px 10px;border-radius:6px;background:${C.ink};color:${C.marfil};white-space:nowrap;box-shadow:0 6px 16px rgba(14,39,14,.18)"><span style="font:800 17px Inter,sans-serif;color:${C.accL}">${d.letter}</span> <span style="font:700 15px Inter,sans-serif">${fmtMm(d.mm)} mm</span> <span style="font:600 10px 'JetBrains Mono',monospace;opacity:.75;margin-left:4px">${d.inch}</span></div>`;
        }
        dimSvg.innerHTML = h;
        dimTxt.innerHTML = t;
      }
      // etiquetas
      let lh = '';
      let ch = '';
      for (const c of s.callouts) {
        if (c.o < 0.02 || !c.at) continue;
        const [ax, ay] = c.at;
        const [lx, ly] = c.label;
        const right = lx > ax;
        const ex = right ? lx - 6 : lx + c.w + 6;
        lh += `<polyline points="${ax.toFixed(1)},${ay.toFixed(1)} ${ex.toFixed(1)},${(ly + 6).toFixed(1)}" fill="none" stroke="${C.acc}" stroke-width="1" opacity="${c.o.toFixed(2)}"/><circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="2.6" fill="${C.acc}" opacity="${c.o.toFixed(2)}"/>`;
        ch += `<div class="call" style="left:${lx.toFixed(1)}px;top:${(ly - 1).toFixed(1)}px;opacity:${c.o.toFixed(2)}"><b><i></i>${c.name}</b><span>${c.sub}</span></div>`;
      }
      callSvg.innerHTML = lh;
      callG.innerHTML = ch;
      pointer(s.cursor);
    },
    pointer,
  };
}
