// Ficha del rodamiento rígido de bolas 6205: 25 × 52 × 15 mm, 9 bolas de 7,938 mm (5/16") sobre un diámetro primitivo
// de 38,5 mm (geometría interna típica de catálogo). Aros torneados con su pista, jaula de acero estampado en dos mitades
// remachadas y sellos 2RS opcionales. Unidades de escena: 1 = 10 mm; eje del rodamiento sobre z.
import * as THREE from 'three';
import {polar} from '../kit-balinera/film.js';
import {adder, arc, caps, createModes, etch, lathe, materials} from '../kit-balinera/geo.js';
import {rollingKin} from '../kit-balinera/kin.js';

const D2R = Math.PI / 180;
const G = {d: 25, D: 52, B: 15, Z: 9, Dw: 7.938, dm: 38.5};
const U = 0.1;
const R = {
  bore: (G.d / 2) * U,
  od: (G.D / 2) * U,
  half: (G.B / 2) * U,
  rc: (G.dm / 2) * U,
  ball: (G.Dw / 2) * U,
  groove: 0.52 * G.Dw * U,
  landIn: 1.67,
  landOut: 2.18,
  recess: 2.3,
  ch: 0.05,
};
const kin = rollingKin(G);

function innerProfile() {
  const {bore, landIn, half: h, ch: c} = R;
  const zg = Math.sqrt(R.groove ** 2 - (R.rc - landIn) ** 2);
  return [[landIn, -h + c], [landIn, -zg], ...arc({rc: R.rc, rg: R.groove, side: -1, z0: -zg, z1: zg}), [landIn, zg], [landIn, h - c], [landIn - c, h], [bore + c, h], [bore, h - c], [bore, -h + c], [bore + c, -h], [landIn - c, -h], [landIn, -h + c]];
}
function outerProfile() {
  const {od, landOut, recess, half: h, ch: c} = R;
  const zg = Math.sqrt(R.groove ** 2 - (landOut - R.rc) ** 2);
  return [[od, -h + c], [od, h - c], [od - c, h], [recess, h], [recess, h - 0.13], [landOut, h - 0.17], [landOut, zg], ...arc({rc: R.rc, rg: R.groove, side: 1, z0: zg, z1: -zg}), [landOut, -zg], [landOut, -h + 0.17], [recess, -h + 0.13], [recess, -h], [od - c, -h], [od, -h + c]];
}
function sealProfile() {
  const h = R.half;
  return [[R.landIn + 0.02, h - 0.16], [R.landIn + 0.12, h - 0.1], [R.recess - 0.02, h - 0.07], [R.recess - 0.01, h - 0.015], [R.recess - 0.08, h - 0.015], [R.landIn + 0.12, h - 0.04], [R.landIn + 0.01, h - 0.1], [R.landIn + 0.02, h - 0.16]];
}
function mirrored(g) {
  g.scale(1, 1, -1);
  const idx = g.index.array;
  for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]];
  g.computeVertexNormals();
  return g;
}

/** Media jaula de acero estampado: cinta ondulada que envuelve cada bola y se apoya en la otra mitad entre bolas. */
export function cageRibbon({Z, rc, ball, s, w = 0.17, t = 0.035, gap = 0.035, bridge = 0.035}) {
  const N = 360;
  const pocket = ball + gap;
  const zAt = (phi) => {
    const step = (Math.PI * 2) / Z;
    const d = Math.abs(((((phi % step) + step) % step) + step / 2) % step - step / 2) * rc;
    return Math.max(bridge, Math.sqrt(Math.max(0, pocket * pocket - d * d)));
  };
  const strips = [
    (z, u) => [rc - w, z + u * t],
    (z, u) => [rc + w, z + u * t],
    (z, u) => [rc - w + u * 2 * w, z],
    (z, u) => [rc - w + u * 2 * w, z + t],
  ];
  const pos = [];
  const index = [];
  let base = 0;
  for (const f of strips) {
    for (let i = 0; i <= N; i++) {
      const phi = (i / N) * Math.PI * 2;
      const z = zAt(phi);
      for (let u = 0; u <= 1; u++) {
        const [r, zz] = f(z, u);
        pos.push(r * Math.cos(phi), r * Math.sin(phi), s * zz);
      }
    }
    for (let i = 0; i < N; i++) {
      const a = base + i * 2;
      index.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
    base += (N + 1) * 2;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

function build() {
  const mk = materials();
  const M = {
    exterior: mk.steel('#c3c6c9'),
    interior: mk.steel('#c9ccd0', 0.4),
    bolas: mk.ball(),
    jaula: new THREE.MeshStandardMaterial({color: '#a9acaa', roughness: 0.5, metalness: 0.85, envMapIntensity: 0.5, side: THREE.DoubleSide}),
    remache: mk.steel('#8d918f', 0.45, 0.5),
    sellos: mk.rubber(),
    corte: mk.cut(),
    corteSello: mk.cutRubber(),
  };
  M.jaula.userData.double = true;
  const all = [];
  const add = adder(all);
  const root = new THREE.Group();

  const outer = new THREE.Group();
  root.add(outer);
  add(outer, lathe(outerProfile()), M.exterior, 'exterior');
  const e1 = etch('LA BALINERA · 6205 · 25 × 52 × 15', R.recess + 0.02, R.od - R.ch, R.half + 0.001, {fontPx: 46});
  e1.userData.part = 'exterior';
  outer.add(e1);
  all.push(e1);

  const inner = new THREE.Group();
  root.add(inner);
  add(inner, lathe(innerProfile()), M.interior, 'interior');
  const e2 = etch('6205 · LA BALINERA', R.bore + R.ch, R.landIn - R.ch, R.half + 0.001, {fontPx: 34});
  e2.userData.part = 'interior';
  inner.add(e2);
  all.push(e2);

  const cage = new THREE.Group();
  root.add(cage);
  const cageF = new THREE.Group();
  const cageB = new THREE.Group();
  cage.add(cageF, cageB);
  add(cageF, cageRibbon({Z: G.Z, rc: R.rc, ball: R.ball, s: 1}), M.jaula, 'jaula');
  add(cageB, cageRibbon({Z: G.Z, rc: R.rc, ball: R.ball, s: -1}), M.jaula, 'jaula');
  const rivetGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.2, 14);
  rivetGeo.rotateX(Math.PI / 2);
  const headGeo = new THREE.SphereGeometry(0.075, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2);
  headGeo.rotateX(Math.PI / 2);
  const ballGeo = new THREE.SphereGeometry(R.ball, 40, 28);
  const balls = [];
  const rivets = [];
  for (let j = 0; j < G.Z; j++) {
    const a = (j / G.Z) * Math.PI * 2;
    const holder = new THREE.Group();
    cage.add(holder);
    balls.push({holder, b: add(holder, ballGeo, M.bolas, 'bolas'), a});
    const ar = a + Math.PI / G.Z;
    const rv = add(cage, rivetGeo, M.remache, 'jaula');
    rv.position.copy(polar(R.rc, ar, 0));
    rivets.push(rv);
    for (const s of [1, -1]) {
      const hd = add(s > 0 ? cageF : cageB, headGeo, M.remache, 'jaula');
      hd.position.copy(polar(R.rc, ar, s * 0.07));
      if (s < 0) hd.rotation.x = Math.PI;
    }
  }

  const seals = new THREE.Group();
  root.add(seals);
  const sealF = add(seals, lathe(sealProfile(), 96), M.sellos, 'sellos');
  const sealB = add(seals, mirrored(lathe(sealProfile(), 96)), M.sellos, 'sellos');

  const C = {outer: caps(outerProfile(), M.corte), inner: caps(innerProfile(), M.corte), sealF: caps(sealProfile(), M.corteSello), sealB: caps(sealProfile(), M.corteSello, -1)};
  for (const c of Object.values(C)) root.add(c);

  const modes = createModes({
    partMats: {exterior: [M.exterior], interior: [M.interior], bolas: [M.bolas], jaula: [M.jaula, M.remache], sellos: [M.sellos]},
    cuttable: [M.exterior, M.interior, M.jaula, M.sellos],
    xrayMats: [M.exterior, M.sellos],
    all,
  });

  const update = ({pose, focus = null, focusK = 0, section = false, xray = 0, explode: e = 0, sellos = 0}) => {
    modes.setSection(section);
    modes.setXray(xray);
    modes.setGhost(focusK > 0.001 ? focus : null, focusK);
    inner.rotation.z = pose.inner;
    cage.rotation.z = pose.cage;
    // desarmado a lo largo del eje
    outer.position.z = 2.5 * e;
    inner.position.z = -2.4 * e;
    cageF.position.z = 1.25 * e;
    cageB.position.z = -1.2 * e;
    for (const b of balls) {
      b.holder.position.copy(polar(R.rc * (1 + 0.16 * e), b.a, 0));
      b.b.rotation.z = pose.ball;
    }
    for (const rv of rivets) rv.visible = e < 0.05;
    sealF.position.z = 3.6 * e;
    sealB.position.z = -3.5 * e;
    seals.visible = sellos > 0.5;
    C.outer.visible = C.inner.visible = section;
    C.sealF.visible = C.sealB.visible = section && seals.visible;
    C.outer.position.z = outer.position.z;
    C.inner.position.z = inner.position.z;
    C.sealF.position.z = sealF.position.z;
    C.sealB.position.z = sealB.position.z;
  };
  return {root, update};
}

export default {
  file: 'rodamiento-6205',
  ref: '6205',
  title: 'Rodamiento rígido de bolas',
  subtitle: '6205 · 25 × 52 × 15 MM · 9 BOLAS DE 7,938 MM · UNA HILERA',
  dims: {
    d: {letter: 'd', name: 'DIÁMETRO INTERIOR', note: 'Donde entra el eje', mm: G.d},
    D: {letter: 'D', name: 'DIÁMETRO EXTERIOR', note: 'El alojamiento o caja', mm: G.D},
    B: {letter: 'B', name: 'ANCHO', note: 'El espesor', mm: G.B},
  },
  dimsNote: 'REFERENCIA ABIERTA · 2RS CON SELLOS',
  parts: [
    {key: 'exterior', label: 'ARO EXTERIOR'},
    {key: 'interior', label: 'ARO INTERIOR'},
    {key: 'bolas', label: 'BOLAS ×9'},
    {key: 'jaula', label: 'JAULA'},
    {key: 'sellos', label: 'SELLOS 2RS'},
  ],
  element: {singular: 'BOLA', plural: 'BOLAS'},
  kin,
  dmRace: G.dm - G.Dw,
  rpm: 1750,
  rpmHigh: 2600,
  rpmMax: 3000,
  motorNote: 'MOTOR 4 POLOS · 60 HZ',
  slow: 40,
  kinNote: 'La jaula y las bolas dan la vuelta al 39,7 % de la velocidad del eje.',
  about: 'Rodamiento rígido de una hilera de bolas: aguanta cargas radiales y axiales moderadas en los dos sentidos. Se ve mucho en motores eléctricos, bombas y ventiladores.',
  facts: [['9', 'BOLAS'], ['39,7%', 'JAULA'], ['3', 'VERSIONES']],
  factsNote: 'ABIERTO · ZZ · 2RS',
  footer: 'MODELO DE ESTUDIO · MEDIDAS NOMINALES · CINEMÁTICA REAL DEL 6205',
  size: R.od,
  dimGeo: {bore: R.bore, od: R.od, zFront: R.half, zBack: -R.half},
  tour: {focus: ['bolas', 'jaula', 'interior']},
  labels: [
    {part: 'exterior', name: 'ARO EXTERIOR', sub: 'FIJO EN EL ALOJAMIENTO', at: (p, e) => polar(2.45, 140 * D2R, R.half + 2.5 * e)},
    {part: 'interior', name: 'ARO INTERIOR', sub: 'GIRA CON EL EJE', at: (p, e) => polar(1.46, 215 * D2R + p.inner, R.half - 2.4 * e)},
    {part: 'bolas', name: 'BOLAS', sub: '9 × 7,938 MM · ACERO AL CROMO', at: (p, e) => polar(R.rc * (1 + 0.16 * e), p.cage + (2 * Math.PI * 5) / 9, R.ball * 0.8)},
    {part: 'jaula', name: 'JAULA', sub: 'ACERO ESTAMPADO · 2 MITADES', at: (p, e) => polar(R.rc + 0.12, p.cage + (2 * Math.PI * 7.5) / 9, 0.12 + 1.25 * e)},
    {part: 'sellos', name: 'SELLOS 2RS', sub: 'CAUCHO · FRENAN POLVO Y AGUA', at: (p, e) => polar(2.0, 30 * D2R, R.half - 0.02 + 3.6 * e), when: (bl) => bl.sellos > 0.5},
    {part: 'pista', name: 'PISTA DE RODADURA', sub: 'LA RANURA DONDE RUEDAN', at: () => polar(R.rc + R.groove * 0.98, 52 * D2R, 0), when: (bl) => bl.corte > 0.5},
  ],
  build,
};
