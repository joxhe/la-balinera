// Ficha del rodamiento axial de bolas 51105: d 25, D 42, H 11 mm. Simple efecto: arandela de eje (gira con el eje),
// arandela de alojamiento (fija) y una corona de bolas en jaula de chapa. Contacto a 90°: la jaula va justo a la mitad
// de la velocidad del eje. Geometría interna aproximada (12 bolas de 6,35 mm).
// Unidades de escena: 1 = 10 mm; eje sobre z. La arandela de eje queda adelante (z > 0).
import * as THREE from 'three';
import {polar} from '../kit-balinera/film.js';
import {adder, caps, createModes, etch, lathe, materials} from '../kit-balinera/geo.js';
import {rollingKin} from '../kit-balinera/kin.js';

const D2R = Math.PI / 180;
const G = {d: 25, D: 42, H: 11, Z: 12, Dw: 6.35, dm: 33.5, alpha: 90 * D2R};
const kin = rollingKin(G);
// face: distancia del plano medio a la cara con canal de cada arandela
const R = {bore: 1.25, hwBore: 1.35, swOd: 2.075, od: 2.1, h: G.H / 20, face: 0.23, rc: G.dm / 20, ball: G.Dw / 20, groove: 0.33};
const ch = 0.05;
const EXPLODE = 1.7;

/** Canal de la arandela en función de r (de r0 a r1), hundido en la cara z = face. */
function grooveByR(r0, r1, n = 20) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const r = r0 + ((r1 - r0) * i) / n;
    const p = [r, Math.max(R.face, Math.sqrt(Math.max(0, R.groove ** 2 - (r - R.rc) ** 2)))];
    p.arc = true;
    pts.push(p);
  }
  return pts;
}

/** Arandela entre z = face (cara del canal) y z = h, de bore a od; recorrido antihorario en (r, z). */
function washerProfile({bore, od}) {
  const {h, face} = R;
  const half = Math.sqrt(R.groove ** 2 - face ** 2);
  return [
    [od, face + ch],
    [od, h - ch],
    [od - ch, h],
    [bore + ch, h],
    [bore, h - ch],
    [bore, face + ch],
    [bore + ch, face],
    [R.rc - half, face],
    ...grooveByR(R.rc - half, R.rc + half),
    [R.rc + half, face],
    [od - ch, face],
    [od, face + ch],
  ];
}
const SHAFT = washerProfile({bore: R.bore, od: R.swOd});
const HOUSING = washerProfile({bore: R.hwBore, od: R.od});

function mirrored(g) {
  g.scale(1, 1, -1);
  const idx = g.index.array;
  for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]];
  g.computeVertexNormals();
  return g;
}

/** Jaula plana de chapa: corona con un alvéolo redondo por bola. */
function cageGeo() {
  const ri = R.rc - 0.39;
  const ro = R.rc + 0.39;
  const t = 0.09;
  const shape = new THREE.Shape();
  shape.absarc(0, 0, ro, 0, Math.PI * 2, false);
  const inner = new THREE.Path();
  inner.absarc(0, 0, ri, 0, Math.PI * 2, true);
  shape.holes.push(inner);
  for (let j = 0; j < G.Z; j++) {
    const a = (j / G.Z) * Math.PI * 2;
    const p = new THREE.Path();
    p.absarc(R.rc * Math.cos(a), R.rc * Math.sin(a), R.ball * 1.06, 0, Math.PI * 2, true);
    shape.holes.push(p);
  }
  const g = new THREE.ExtrudeGeometry(shape, {depth: t, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 1, curveSegments: 96});
  g.translate(0, 0, -t / 2);
  g.computeVertexNormals();
  return g;
}

function build() {
  const mk = materials();
  const M = {
    exterior: mk.steel('#bfc2c5'),
    interior: mk.steel('#c9ccd0', 0.4),
    bolas: mk.ball(),
    jaula: mk.steel('#8d928d', 0.5, 0.5),
    corte: mk.cut(),
  };
  M.jaula.side = THREE.DoubleSide;
  M.jaula.userData.double = true;
  const all = [];
  const add = adder(all);
  const root = new THREE.Group();

  // arandela de eje (adelante, gira) y arandela de alojamiento (atrás, fija)
  const shaft = new THREE.Group();
  root.add(shaft);
  add(shaft, lathe(SHAFT, 144), M.interior, 'interior');
  const e1 = etch('LA BALINERA · 51105 · 25 × 42 × 11', R.bore + ch, R.swOd - ch, R.h + 0.001, {fontPx: 64});
  e1.userData.part = 'interior';
  shaft.add(e1);
  all.push(e1);

  const housing = new THREE.Group();
  root.add(housing);
  add(housing, mirrored(lathe(HOUSING, 144)), M.exterior, 'exterior');

  // jaula y bolas en el plano medio
  const cage = new THREE.Group();
  root.add(cage);
  add(cage, cageGeo(), M.jaula, 'jaula');
  const ballGeo = new THREE.SphereGeometry(R.ball, 36, 24);
  const balls = [];
  for (let j = 0; j < G.Z; j++) {
    const a = (j / G.Z) * Math.PI * 2;
    const holder = new THREE.Group();
    holder.position.copy(polar(R.rc, a, 0));
    holder.rotation.z = a; // x local apunta hacia afuera: el eje de giro de la bola en un axial
    cage.add(holder);
    balls.push(add(holder, ballGeo, M.bolas, 'bolas'));
  }

  const C = {shaft: caps(SHAFT, M.corte), housing: caps(HOUSING, M.corte, -1)};
  for (const c of Object.values(C)) root.add(c);
  const modes = createModes({
    partMats: {exterior: [M.exterior], interior: [M.interior], bolas: [M.bolas], jaula: [M.jaula]},
    cuttable: [M.exterior, M.interior, M.jaula],
    xrayMats: [M.exterior, M.interior],
    all,
  });

  const update = ({pose, focus = null, focusK = 0, section = false, xray = 0, explode: e = 0}) => {
    modes.setSection(section);
    modes.setXray(xray);
    modes.setGhost(focusK > 0.001 ? focus : null, focusK);
    shaft.position.z = EXPLODE * e;
    housing.position.z = -EXPLODE * e;
    shaft.rotation.z = pose.inner;
    cage.rotation.z = pose.cage;
    for (const b of balls) b.rotation.x = pose.ball;
    C.shaft.visible = C.housing.visible = section;
    C.shaft.position.z = shaft.position.z;
    C.housing.position.z = housing.position.z;
  };
  return {root, update};
}

export default {
  file: 'rodamiento-51105',
  ref: '51105',
  title: 'Rodamiento axial de bolas',
  subtitle: '51105 · 25 × 42 × 11 MM · SIMPLE EFECTO · CONTACTO A 90°',
  dims: {
    d: {letter: 'd', name: 'DIÁMETRO INTERIOR', note: 'En la arandela de eje', mm: G.d},
    D: {letter: 'D', name: 'DIÁMETRO EXTERIOR', note: 'En la arandela fija', mm: G.D},
    B: {letter: 'H', name: 'ALTURA', note: 'Las dos arandelas armadas', mm: G.H},
  },
  dimsNote: 'AGUANTA EMPUJE EN UN SOLO SENTIDO',
  parts: [
    {key: 'interior', label: 'ARANDELA DE EJE'},
    {key: 'exterior', label: 'ARANDELA FIJA'},
    {key: 'bolas', label: 'BOLAS ×12'},
    {key: 'jaula', label: 'JAULA'},
  ],
  element: {singular: 'BOLA', plural: 'BOLAS'},
  races: {outer: 'ARAND. FIJA', inner: 'ARAND. EJE'},
  rpmLabel: 'RPM DEL EJE · ARANDELA DE EJE',
  kin,
  dmRace: G.dm,
  rpm: 1000,
  rpmHigh: 2000,
  rpmMax: 3000,
  motorNote: 'HUSILLO DE TALADRO DE BANCO',
  slow: 30,
  kinNote: 'La jaula y las bolas dan la vuelta justo a la mitad de la velocidad del eje: el contacto es a 90°.',
  about: 'Rodamiento axial de bolas de simple efecto: dos arandelas con canal y una corona de bolas en jaula. Aguanta empuje a lo largo del eje en un solo sentido; no lleva carga radial. Las tres piezas vienen sueltas y se arman en el sitio.',
  facts: [['12', 'BOLAS'], ['90°', 'CONTACTO'], ['1', 'SENTIDO']],
  factsNote: 'MESAS GIRATORIAS, GATOS, HUSILLOS',
  footer: 'MODELO DE ESTUDIO · MEDIDAS NOMINALES · GEOMETRÍA INTERNA APROXIMADA',
  size: R.od,
  explodeZoom: 0.5,
  views: {
    tres: (u) => ({tx: 0, ty: -0.1, tz: 0, az: 34 + 2 * u, el: 24, d: 16.5, sx: 0, sy: -20}),
  },
  dimGeo: {bore: R.bore, od: R.od, zFront: R.h, zBack: -R.h, zOd: -R.h, topFront: R.swOd},
  tour: {focus: ['interior', 'bolas', 'jaula']},
  labels: [
    {part: 'interior', name: 'ARANDELA DE EJE', sub: 'GIRA CON EL EJE', at: (p, e) => polar(1.66, 128 * D2R + p.inner, R.h + EXPLODE * e)},
    {part: 'exterior', name: 'ARANDELA FIJA', sub: 'SE APOYA EN EL ALOJAMIENTO', at: (p, e) => polar(R.od, 235 * D2R, -0.4 - EXPLODE * e)},
    {part: 'bolas', name: 'BOLAS', sub: '12 · RUEDAN ENTRE LAS DOS', at: (p) => polar(R.rc, p.cage + Math.PI * 0.85, 0)},
    {part: 'jaula', name: 'JAULA', sub: 'CHAPA DE ACERO', at: (p) => polar(R.rc + 0.36, p.cage + Math.PI * 1.55, 0.05)},
    {part: 'pista', name: 'CANALES', sub: 'UNO EN CADA ARANDELA', at: () => polar(R.rc, 89 * D2R, R.groove - 0.01), when: (bl) => bl.corte > 0.5},
  ],
  build,
};
