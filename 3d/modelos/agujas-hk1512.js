// Ficha del rodamiento de agujas de copa embutida HK1512: Fw 15, D 21, C 12 mm. Copa de chapa con dos pestañas, jaula
// con 16 agujas y sin aro interior: las agujas ruedan directo sobre el eje (aquí un tramo de eje que gira).
// Geometría interna aproximada (agujas de 2 × 9 mm).
// Unidades de escena: 1 = 10 mm; eje sobre z.
import * as THREE from 'three';
import {polar} from '../kit-balinera/film.js';
import {adder, caps, createModes, etch, lathe, materials} from '../kit-balinera/geo.js';
import {rollingKin} from '../kit-balinera/kin.js';

const D2R = Math.PI / 180;
const G = {d: 15, D: 21, C: 12, Z: 16, Dw: 2, Lw: 9, dm: 17};
const kin = rollingKin(G);
const R = {
  shaft: G.d / 20,
  od: G.D / 20,
  shell: 0.95, // radio interior de la copa: la pista exterior
  lip: 0.87, // radio interior de las pestañas
  half: G.C / 20,
  lipT: 0.06,
  rc: G.dm / 20,
  nr: G.Dw / 20,
  nl: G.Lw / 10,
  shaftFront: 0.85, // el eje asoma poco adelante y sigue hacia atrás
  shaftBack: -1.6,
};
const ch = 0.035;
const EX = {cup: 1.5, shaft: 2.3};

/** Copa: cilindro de chapa con pestaña hacia adentro en los dos extremos (recorrido antihorario en r, z). */
function cupProfile() {
  const {od, shell, lip, half: h, lipT} = R;
  return [
    [od, -h + ch],
    [od, h - ch],
    [od - ch, h],
    [lip + 0.012, h],
    [lip, h - 0.012],
    [lip, h - lipT],
    [shell, h - lipT],
    [shell, -h + lipT],
    [lip, -h + lipT],
    [lip, -h + 0.012],
    [lip + 0.012, -h],
    [od - ch, -h],
    [od, -h + ch],
  ];
}
/** Tramo de eje que hace de pista interior. */
function shaftProfile() {
  const r = R.shaft - 0.002;
  const [z0, z1] = [R.shaftBack, R.shaftFront];
  return [
    [0.001, z0],
    [r - 0.06, z0],
    [r, z0 + 0.06],
    [r, z1 - 0.06],
    [r - 0.06, z1],
    [0.13, z1],
    [0.06, z1 - 0.07],
    [0.001, z1 - 0.07],
    [0.001, z0],
  ];
}
/** Aro lateral de la jaula, de z0 a z1. */
const cageRingProfile = (z0, z1) => [[0.92, z0], [0.92, z1], [0.79, z1], [0.79, z0], [0.92, z0]];
const WIN = R.nl / 2 + 0.015; // media ventana de la jaula
const RING = [WIN, R.half - R.lipT - 0.008];

function build() {
  const mk = materials();
  const M = {
    exterior: mk.steel('#c3c6c9', 0.38),
    interior: mk.steel('#b6babe', 0.46, 0.6),
    agujas: mk.ball(),
    jaula: mk.steel('#7d837d', 0.5, 0.5),
    corte: mk.cut(),
  };
  const all = [];
  const add = adder(all);
  const root = new THREE.Group();

  const cup = new THREE.Group();
  root.add(cup);
  add(cup, lathe(cupProfile(), 144), M.exterior, 'exterior');
  const e1 = etch('LA BALINERA · HK1512 · LA BALINERA · HK1512', R.lip + 0.01, R.od - ch, R.half + 0.001, {fontPx: 26, repeat: 1});
  e1.userData.part = 'exterior';
  cup.add(e1);
  all.push(e1);

  const shaft = new THREE.Group();
  root.add(shaft);
  add(shaft, lathe(shaftProfile(), 96), M.interior, 'interior');

  // jaula: dos aros y una barra entre cada par de agujas; las agujas van en las ventanas
  const cage = new THREE.Group();
  root.add(cage);
  add(cage, lathe(cageRingProfile(RING[0], RING[1]), 120), M.jaula, 'jaula');
  add(cage, lathe(cageRingProfile(-RING[1], -RING[0]), 120), M.jaula, 'jaula');
  const barGeo = new THREE.BoxGeometry(0.1, 0.075, 2 * WIN + 0.01);
  const needleGeo = new THREE.CapsuleGeometry(R.nr, R.nl - 2 * R.nr, 4, 18);
  needleGeo.rotateX(Math.PI / 2);
  const needles = [];
  for (let j = 0; j < G.Z; j++) {
    const a = (j / G.Z) * Math.PI * 2;
    const holder = new THREE.Group();
    holder.position.copy(polar(R.rc, a, 0));
    cage.add(holder);
    needles.push({holder, a, n: add(holder, needleGeo, M.agujas, 'agujas')});
    const ab = a + Math.PI / G.Z;
    const bar = add(cage, barGeo, M.jaula, 'jaula');
    bar.position.copy(polar(0.86, ab, 0));
    bar.rotation.z = ab;
  }

  const C = {cup: caps(cupProfile(), M.corte), shaft: caps(shaftProfile(), M.corte)};
  for (const c of Object.values(C)) root.add(c);
  const modes = createModes({
    partMats: {exterior: [M.exterior], interior: [M.interior], agujas: [M.agujas], jaula: [M.jaula]},
    cuttable: [M.exterior, M.interior, M.jaula],
    xrayMats: [M.exterior],
    all,
  });

  const update = ({pose, focus = null, focusK = 0, section = false, xray = 0, explode: e = 0}) => {
    modes.setSection(section);
    modes.setXray(xray);
    modes.setGhost(focusK > 0.001 ? focus : null, focusK);
    cup.position.z = EX.cup * e;
    shaft.position.z = -EX.shaft * e;
    shaft.rotation.z = pose.inner;
    cage.rotation.z = pose.cage;
    for (const nd of needles) {
      nd.holder.position.copy(polar(R.rc + 0.12 * e, nd.a, 0));
      nd.n.rotation.z = pose.ball;
    }
    C.cup.visible = C.shaft.visible = section;
    C.cup.position.z = cup.position.z;
    C.shaft.position.z = shaft.position.z;
  };
  return {root, update};
}

const pct = (kin.cage * 100).toFixed(1).replace('.', ',');
export default {
  file: 'rodamiento-hk1512',
  ref: 'HK1512',
  title: 'Rodamiento de agujas HK',
  subtitle: 'HK1512 · 15 × 21 × 12 MM · COPA EMBUTIDA · SIN ARO INTERIOR',
  dims: {
    d: {letter: 'd', name: 'DIÁMETRO DEL EJE', note: 'Fw · ahí ruedan las agujas', mm: G.d},
    D: {letter: 'D', name: 'DIÁMETRO EXTERIOR', note: 'Entra a presión', mm: G.D},
    B: {letter: 'B', name: 'ANCHO (C)', note: 'Largo de la copa', mm: G.C},
  },
  dimsNote: 'EL EJE DEBE SER TEMPLADO Y RECTIFICADO',
  parts: [
    {key: 'exterior', label: 'COPA'},
    {key: 'agujas', label: 'AGUJAS ×16'},
    {key: 'jaula', label: 'JAULA'},
    {key: 'interior', label: 'EJE'},
  ],
  element: {singular: 'AGUJA', plural: 'AGUJAS'},
  races: {outer: 'COPA', inner: 'EJE'},
  rpmLabel: 'RPM DEL EJE',
  kin,
  dmRace: G.d,
  rpm: 3000,
  rpmHigh: 6000,
  rpmMax: 8000,
  motorNote: 'CAJA DE CAMBIOS DE MOTO',
  slow: 80,
  kinNote: `La jaula y las agujas dan la vuelta al ${pct} % de la velocidad del eje.`,
  about: 'Rodamiento de agujas de copa embutida: una copa de chapa delgada con 16 agujas en jaula. No trae aro interior: las agujas ruedan directo sobre el eje. Ocupa muy poco espacio y aguanta buena carga radial. Se monta a presión en el alojamiento.',
  facts: [['16', 'AGUJAS'], ['3 mm', 'DE SECCIÓN'], ['0', 'ARO INTERIOR']],
  factsNote: 'CAJAS DE CAMBIO, BOMBAS, HERRAMIENTAS',
  footer: 'MODELO DE ESTUDIO · MEDIDAS NOMINALES · GEOMETRÍA INTERNA APROXIMADA',
  size: R.od,
  camScale: 0.66,
  camZ: -0.2,
  explodeZoom: 0.55,
  dimGeo: {bore: R.shaft, od: R.od, zFront: R.half, zBack: -R.half, zBore: R.shaftFront + 0.01},
  tour: {focus: ['agujas', 'jaula', 'interior']},
  labels: [
    {part: 'exterior', name: 'COPA', sub: 'CHAPA EMBUTIDA · VA A PRESIÓN', at: (p, e) => polar(R.od, 128 * D2R, 0.2 + EX.cup * e)},
    {part: 'interior', name: 'EJE', sub: 'HACE DE PISTA INTERIOR', at: (p, e) => polar(R.shaft, 215 * D2R + p.inner, 0.75 - EX.shaft * e)},
    {part: 'agujas', name: 'AGUJAS', sub: '16 RODILLOS DELGADOS', at: (p, e) => polar(R.rc + 0.12 * e, p.cage + Math.PI * 0.85, 0.42)},
    {part: 'jaula', name: 'JAULA', sub: 'MANTIENE LAS AGUJAS PARALELAS', at: (p) => polar(0.92, p.cage + Math.PI * 1.55, RING[1])},
    {part: 'pista', name: 'PISTA EN EL EJE', sub: 'TEMPLADO Y RECTIFICADO', at: () => polar(R.shaft, 89 * D2R, 0), when: (bl) => bl.corte > 0.5},
  ],
  build,
};
