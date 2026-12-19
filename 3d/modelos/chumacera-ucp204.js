// Ficha de la chumacera de piso UCP204: soporte P204 de hierro fundido (altura al eje 33,3 mm, largo 127 mm, entre
// agujeros 95 mm, base de 38 mm) con el inserto UC204 (eje 20 mm, D 47 mm, aro interior extendido de 31 mm con dos
// prisioneros, aro exterior esférico de 17 mm). Geometría interna aproximada (8 bolas de 7,938 mm, como un 6204).
// Unidades de escena: 1 = 10 mm; eje del rodamiento sobre z, el soporte apoyado en el piso (y hacia arriba).
import * as THREE from 'three';
import {polar} from '../kit-balinera/film.js';
import {adder, arc, caps, createModes, etch, lathe, materials} from '../kit-balinera/geo.js';
import {rollingKin} from '../kit-balinera/kin.js';
import {cageRibbon} from './rigido-6205.js';

const D2R = Math.PI / 180;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const G = {d: 20, D: 47, B: 31, C: 17, H: 33.3, L: 127, J: 95, A: 38, H1: 14, Z: 8, Dw: 7.938, dm: 33.5};
const kin = rollingKin(G);
const R = {
  bore: G.d / 20,
  sphere: G.D / 20, // radio de la esfera del aro exterior (y del asiento del soporte)
  half: G.C / 20, // medio ancho del aro exterior
  inBack: -1.27, // aro interior: cara de atrás y cara de adelante (lado de los prisioneros)
  inFront: 1.83,
  landIn: 1.42,
  landOut: 1.95,
  recess: 2.05,
  rc: G.dm / 20,
  ball: G.Dw / 20,
  groove: 0.52 * G.Dw * 0.1,
  screwZ: 1.4,
};
// soporte
const S = {base: -G.H / 10, baseTop: -G.H / 10 + G.H1 / 10, halfL: G.L / 20, halfA: G.A / 20, slotX: G.J / 20, boss: 3.17, halfW: 1.2, foot: 3.9};
const ch = 0.04;
const EX = {housing: 2.6, inner: 3.0, seal: 1.1, balls: 0.15};

function outerProfile() {
  const {sphere: rs, half: h, landOut, recess, rc, groove} = R;
  const zg = Math.sqrt(groove ** 2 - (landOut - rc) ** 2);
  const sph = [];
  for (let i = 0; i <= 24; i++) {
    const z = -h + ch + ((2 * (h - ch)) * i) / 24;
    const p = [Math.sqrt(rs * rs - z * z), z];
    p.arc = true;
    sph.push(p);
  }
  const edge = Math.sqrt(rs * rs - h * h);
  return [
    ...sph,
    [edge - ch, h],
    [recess, h],
    [recess, h - 0.12],
    [landOut, h - 0.16],
    [landOut, zg],
    ...arc({rc, rg: groove, side: 1, z0: zg, z1: -zg}),
    [landOut, -zg],
    [landOut, -h + 0.16],
    [recess, -h + 0.12],
    [recess, -h],
    [edge - ch, -h],
    sph[0],
  ];
}
function innerProfile() {
  const {bore, landIn, inBack: z0, inFront: z1, rc, groove} = R;
  const zg = Math.sqrt(groove ** 2 - (rc - landIn) ** 2);
  return [
    [landIn, z0 + ch],
    [landIn, -zg],
    ...arc({rc, rg: groove, side: -1, z0: -zg, z1: zg}),
    [landIn, zg],
    [landIn, z1 - ch],
    [landIn - ch, z1],
    [bore + ch, z1],
    [bore, z1 - ch],
    [bore, z0 + ch],
    [bore + ch, z0],
    [landIn - ch, z0],
    [landIn, z0 + ch],
  ];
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
/** Centra en z (o apoya en y) una geometría extruida con bisel. */
function centerZ(g) {
  g.computeBoundingBox();
  g.translate(0, 0, -(g.boundingBox.min.z + g.boundingBox.max.z) / 2);
  return g;
}

// Costado del cuerpo: los flancos bajan tangentes al cubo redondo hasta la base.
const P0 = {x: S.foot, y: S.baseTop - 0.05};
const TAN = (() => {
  const d = Math.hypot(P0.x, P0.y);
  const a = Math.atan2(P0.y, P0.x) + Math.acos(S.boss / d);
  return {a, x: S.boss * Math.cos(a), y: S.boss * Math.sin(a)};
})();
const BEV = 0.06;

function bodyGeo() {
  const sh = new THREE.Shape();
  sh.moveTo(-P0.x, P0.y);
  sh.lineTo(P0.x, P0.y);
  sh.lineTo(TAN.x, TAN.y);
  sh.absarc(0, 0, S.boss, TAN.a, Math.PI - TAN.a, false);
  sh.lineTo(-P0.x, P0.y);
  const hole = new THREE.Path();
  hole.absarc(0, 0, R.sphere + BEV, 0, Math.PI * 2, true);
  sh.holes.push(hole);
  return centerZ(new THREE.ExtrudeGeometry(sh, {depth: 2 * S.halfW - 2 * BEV, bevelEnabled: true, bevelThickness: BEV, bevelSize: BEV, bevelSegments: 2, curveSegments: 72}));
}
function baseGeo() {
  const {halfL: x, halfA: z} = S;
  const r = 0.35;
  const sh = new THREE.Shape();
  sh.moveTo(-x + r, -z);
  sh.lineTo(x - r, -z);
  sh.quadraticCurveTo(x, -z, x, -z + r);
  sh.lineTo(x, z - r);
  sh.quadraticCurveTo(x, z, x - r, z);
  sh.lineTo(-x + r, z);
  sh.quadraticCurveTo(-x, z, -x, z - r);
  sh.lineTo(-x, -z + r);
  sh.quadraticCurveTo(-x, -z, -x + r, -z);
  for (const sx of [-1, 1]) {
    // agujero alargado para el perno (13 mm de ancho)
    const c = sx * S.slotX;
    const hl = 0.22;
    const rr = 0.65;
    const slot = new THREE.Path();
    slot.absarc(c + hl, 0, rr, -Math.PI / 2, Math.PI / 2, false);
    slot.absarc(c - hl, 0, rr, Math.PI / 2, (3 * Math.PI) / 2, false);
    sh.holes.push(slot);
  }
  const t = S.baseTop - S.base;
  const g = new THREE.ExtrudeGeometry(sh, {depth: t - 2 * BEV, bevelEnabled: true, bevelThickness: BEV, bevelSize: BEV, bevelSegments: 2, curveSegments: 40});
  g.rotateX(-Math.PI / 2); // (x, s, t) → (x, t, -s): la extrusión queda hacia arriba
  g.computeBoundingBox();
  g.translate(0, S.base - g.boundingBox.min.y, 0);
  return g;
}
function graseraGroup(mat, add) {
  const g = new THREE.Group();
  const hex = new THREE.CylinderGeometry(0.24, 0.24, 0.26, 6);
  add(g, hex, mat, 'soporte').position.y = S.boss + 0.08;
  add(g, new THREE.CylinderGeometry(0.09, 0.11, 0.22, 16), mat, 'soporte').position.y = S.boss + 0.3;
  add(g, new THREE.SphereGeometry(0.13, 18, 12), mat, 'soporte').position.y = S.boss + 0.46;
  return g;
}

function build() {
  const mk = materials();
  const M = {
    soporte: new THREE.MeshStandardMaterial({color: '#3a5a37', roughness: 0.62, metalness: 0.15}),
    grasera: mk.steel('#c9a85c', 0.35, 0.6),
    exterior: mk.steel('#c3c6c9'),
    interior: mk.steel('#c9ccd0', 0.4),
    prisionero: mk.steel('#3a3e3a', 0.45, 0.5),
    bolas: mk.ball(),
    jaula: mk.steel('#a9adb0', 0.48, 0.5),
    sellos: mk.rubber(),
    corte: mk.cut(),
    corteSello: mk.cutRubber(),
  };
  M.jaula.userData.double = true;
  const all = [];
  const add = adder(all);
  const root = new THREE.Group();

  // soporte
  const housing = new THREE.Group();
  root.add(housing);
  add(housing, baseGeo(), M.soporte, 'soporte');
  add(housing, bodyGeo(), M.soporte, 'soporte');
  housing.add(graseraGroup(M.grasera, add));
  // caras de corte del cubo (el corte quita el cuarto x > 0, y > 0)
  const xAt0 = P0.x + (TAN.x - P0.x) * ((0 - P0.y) / (TAN.y - P0.y));
  const capH = new THREE.Group();
  const c1 = new THREE.Mesh(new THREE.PlaneGeometry(2 * S.halfW, S.boss - R.sphere), M.corte);
  c1.rotation.y = Math.PI / 2;
  c1.position.set(0, (S.boss + R.sphere) / 2, 0);
  const c2 = new THREE.Mesh(new THREE.PlaneGeometry(xAt0 - R.sphere, 2 * S.halfW), M.corte);
  c2.rotation.x = Math.PI / 2;
  c2.position.set((xAt0 + R.sphere) / 2, 0, 0);
  capH.add(c1, c2);
  capH.visible = false;
  housing.add(capH);

  // inserto UC204
  const outer = new THREE.Group();
  root.add(outer);
  add(outer, lathe(outerProfile(), 144), M.exterior, 'exterior');

  const inner = new THREE.Group();
  root.add(inner);
  add(inner, lathe(innerProfile(), 144), M.interior, 'interior');
  const e1 = etch('UC204 · LA BALINERA · UC204 · LA BALINERA', R.bore + ch, R.landIn - ch, R.inFront + 0.001, {fontPx: 30, repeat: 1});
  e1.userData.part = 'interior';
  inner.add(e1);
  all.push(e1);
  const screwGeo = new THREE.CylinderGeometry(0.25, 0.25, R.landIn + 0.012 - R.bore - 0.04, 24);
  const socketGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.02, 6);
  const SCREWS = [60 * D2R, 180 * D2R];
  for (const a of SCREWS) {
    const h = new THREE.Group();
    h.rotation.z = a;
    h.position.z = R.screwZ;
    inner.add(h);
    const s = add(h, screwGeo, M.prisionero, 'interior');
    s.rotation.z = -Math.PI / 2; // eje del tornillo hacia afuera
    s.position.x = (R.landIn + 0.012 + R.bore + 0.04) / 2;
    const k = add(h, socketGeo, new THREE.MeshBasicMaterial({color: '#0b0d0b'}), 'interior');
    k.rotation.z = -Math.PI / 2;
    k.position.x = R.landIn + 0.014;
  }

  const cage = new THREE.Group();
  root.add(cage);
  add(cage, cageRibbon({Z: G.Z, rc: R.rc, ball: R.ball, s: 1}), M.jaula, 'jaula');
  add(cage, cageRibbon({Z: G.Z, rc: R.rc, ball: R.ball, s: -1}), M.jaula, 'jaula');
  const ballGeo = new THREE.SphereGeometry(R.ball, 36, 24);
  const balls = [];
  for (let j = 0; j < G.Z; j++) {
    const a = (j / G.Z) * Math.PI * 2;
    const holder = new THREE.Group();
    cage.add(holder);
    balls.push({holder, a, b: add(holder, ballGeo, M.bolas, 'bolas')});
  }

  const seals = new THREE.Group();
  root.add(seals);
  const sealF = add(seals, lathe(sealProfile(), 96), M.sellos, 'sellos');
  const sealB = add(seals, mirrored(lathe(sealProfile(), 96)), M.sellos, 'sellos');

  const C = {
    outer: caps(outerProfile(), M.corte),
    inner: caps(innerProfile(), M.corte),
    sealF: caps(sealProfile(), M.corteSello),
    sealB: caps(sealProfile(), M.corteSello, -1),
  };
  for (const c of Object.values(C)) root.add(c);
  const modes = createModes({
    partMats: {soporte: [M.soporte, M.grasera], exterior: [M.exterior], interior: [M.interior, M.prisionero], bolas: [M.bolas], jaula: [M.jaula], sellos: [M.sellos]},
    cuttable: [M.soporte, M.exterior, M.interior, M.jaula, M.sellos],
    xrayMats: [M.soporte, M.exterior, M.sellos],
    all,
  });

  const update = ({pose, focus = null, focusK = 0, section = false, xray = 0, explode: e = 0, sellos = 0}) => {
    modes.setSection(section);
    modes.setXray(xray);
    modes.setGhost(focusK > 0.001 ? focus : null, focusK);
    // desarmado: el soporte se corre hacia atrás, el aro interior sale hacia adelante, las bolas se abren
    housing.position.z = -EX.housing * e;
    inner.position.z = EX.inner * e;
    inner.rotation.z = pose.inner;
    cage.rotation.z = pose.cage;
    for (const b of balls) {
      b.holder.position.copy(polar(R.rc * (1 + EX.balls * e), b.a, 0));
      b.b.rotation.z = pose.ball;
    }
    sealF.position.z = EX.seal * e;
    sealB.position.z = -EX.seal * e;
    seals.visible = sellos > 0.5;
    capH.visible = section;
    C.outer.visible = C.inner.visible = section;
    C.sealF.visible = C.sealB.visible = section && seals.visible;
    C.inner.position.z = inner.position.z;
    C.sealF.position.z = sealF.position.z;
    C.sealB.position.z = sealB.position.z;
  };
  return {root, update};
}

const pct = (kin.cage * 100).toFixed(1).replace('.', ',');
export default {
  file: 'chumacera-ucp204',
  ref: 'UCP204',
  title: 'Chumacera de piso UCP',
  subtitle: 'UCP204 · EJE DE 20 MM · SOPORTE P204 + INSERTO UC204',
  dims: {
    d: {letter: 'd', name: 'DIÁMETRO DEL EJE', note: 'Donde entra el eje', mm: G.d},
    D: {letter: 'L', name: 'LARGO TOTAL', note: 'De punta a punta de la base', mm: G.L},
    B: {letter: 'B', name: 'ANCHO', note: 'Aro interior del rodamiento', mm: G.B},
  },
  dimsNote: 'ALTURA AL CENTRO DEL EJE: 33,3 MM',
  parts: [
    {key: 'soporte', label: 'SOPORTE'},
    {key: 'exterior', label: 'ARO EXTERIOR'},
    {key: 'interior', label: 'ARO INTERIOR'},
    {key: 'bolas', label: 'BOLAS ×8'},
    {key: 'jaula', label: 'JAULA'},
    {key: 'sellos', label: 'SELLOS'},
  ],
  element: {singular: 'BOLA', plural: 'BOLAS'},
  kin,
  dmRace: G.dm - G.Dw,
  rpm: 500,
  rpmHigh: 1200,
  rpmMax: 2000,
  motorNote: 'BANDA TRANSPORTADORA',
  slow: 20,
  kinNote: `La jaula y las bolas dan la vuelta al ${pct} % de la velocidad del eje.`,
  about: 'Chumacera de piso: soporte de hierro fundido que se atornilla a la base, con un rodamiento de inserto adentro. El aro exterior es esférico y se alinea solo; el interior se fija al eje con dos prisioneros. Trae grasera.',
  facts: [['33,3', 'MM AL EJE'], ['8', 'BOLAS'], ['2', 'PRISIONEROS']],
  factsNote: 'BANDAS, VENTILADORES, MAQUINARIA AGRÍCOLA',
  footer: 'MODELO DE ESTUDIO · MEDIDAS NOMINALES · GEOMETRÍA INTERNA APROXIMADA',
  size: R.sphere,
  floor: S.base - 0.005,
  camScale: 1.9,
  camZ: 0,
  explodeZoom: 0.32,
  dimGeo: {
    bore: R.bore,
    od: R.sphere,
    zFront: R.inFront,
    zBack: R.inBack,
    zBore: R.inFront + 0.01,
    topB: S.boss + 0.7,
    topFront: R.landIn,
    topBack: R.landIn,
    L: G.L / 10,
    yL: S.base - 0.55,
    yLFrom: S.base + 0.5,
    zL: S.halfA,
  },
  tour: {focus: ['soporte', 'exterior', 'interior']},
  labels: [
    {part: 'soporte', name: 'SOPORTE', sub: 'HIERRO FUNDIDO · VA ATORNILLADO', at: (p, e) => V(-5.5, S.base + 0.7, S.halfA - EX.housing * e)},
    {part: 'soporte', name: 'GRASERA', sub: 'PARA ENGRASAR SIN DESARMAR', at: (p, e) => V(0, S.boss + 0.5, -EX.housing * e)},
    {part: 'exterior', name: 'ARO EXTERIOR', sub: 'ESFÉRICO: SE ALINEA SOLO', at: () => polar(2.05, 140 * D2R, R.half)},
    {part: 'interior', name: 'ARO INTERIOR', sub: 'EXTENDIDO · 2 PRISIONEROS', at: (p, e) => polar(R.landIn + 0.01, 60 * D2R + p.inner, R.screwZ + EX.inner * e)},
    {part: 'bolas', name: 'BOLAS', sub: '8 · ENTRE LOS DOS AROS', at: (p, e) => polar(R.rc * (1 + EX.balls * e), p.cage + Math.PI * 0.85, 0.3)},
    {part: 'jaula', name: 'JAULA', sub: 'CHAPA DE ACERO', at: (p) => polar(R.rc + 0.1, p.cage + Math.PI * 1.55, 0.35)},
    {part: 'sellos', name: 'SELLOS', sub: 'CAUCHO · AFUERA EL POLVO', at: (p, e) => polar(1.75, 35 * D2R, R.half - 0.02 + EX.seal * e), when: (bl) => bl.sellos > 0.5},
    {part: 'pista', name: 'PISTA', sub: 'EL CANAL DONDE RUEDAN LAS BOLAS', at: () => polar(R.rc + R.groove * 0.98, 89 * D2R, 0), when: (bl) => bl.corte > 0.5},
  ],
  build,
};
