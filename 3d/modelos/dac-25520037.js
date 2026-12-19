// Ficha de la balinera de rueda DAC25520037: d 25, D 52, B 37 mm. Doble hilera de bolas de contacto angular en un
// solo aro exterior con dos pistas; el aro interior va partido en dos mitades; dos jaulas de poliamida y sellos a los
// dos lados (viene sellada de fábrica). Geometría interna aproximada (2 × 12 bolas de 7,938 mm, contacto ≈ 35°).
// Unidades de escena: 1 = 10 mm; eje sobre z.
import * as THREE from 'three';
import {polar} from '../kit-balinera/film.js';
import {adder, arc, caps, createModes, etch, lathe, materials} from '../kit-balinera/geo.js';
import {rollingKin} from '../kit-balinera/kin.js';
import {cageRibbon} from './rigido-6205.js';

const D2R = Math.PI / 180;
const G = {d: 25, D: 52, B: 37, Z: 12, Dw: 7.938, dm: 38.5, alpha: 35 * D2R};
const kin = rollingKin(G);
const R = {bore: 1.25, od: 2.6, half: G.B / 20, rc: G.dm / 20, ball: G.Dw / 20, groove: 0.52 * G.Dw * 0.1, landIn: 1.67, landOut: 2.18, recess: 2.3, row: 0.85};
const ch = 0.05;

function outerProfile() {
  const {od, landOut, recess, half: h, row} = R;
  const zg = Math.sqrt(R.groove ** 2 - (landOut - R.rc) ** 2);
  return [
    [od, -h + ch],
    [od, h - ch],
    [od - ch, h],
    [recess, h],
    [recess, h - 0.13],
    [landOut, h - 0.17],
    [landOut, row + zg],
    ...arc({rc: R.rc, zc: row, rg: R.groove, side: 1, z0: row + zg, z1: row - zg}),
    [landOut, row - zg],
    [landOut, -row + zg],
    ...arc({rc: R.rc, zc: -row, rg: R.groove, side: 1, z0: -row + zg, z1: -row - zg}),
    [landOut, -row - zg],
    [landOut, -h + 0.17],
    [recess, -h + 0.13],
    [recess, -h],
    [od - ch, -h],
    [od, -h + ch],
  ];
}
/** Media de aro interior, de z = 0 a z = +h (s = +1) o reflejada (s = -1). */
function innerHalfProfile() {
  const {bore, landIn, half: h, row} = R;
  const zg = Math.sqrt(R.groove ** 2 - (R.rc - landIn) ** 2);
  return [
    [landIn, 0.01],
    [landIn, row - zg],
    ...arc({rc: R.rc, zc: row, rg: R.groove, side: -1, z0: row - zg, z1: row + zg}),
    [landIn, row + zg],
    [landIn, h - ch],
    [landIn - ch, h],
    [bore + ch, h],
    [bore, h - ch],
    [bore, 0.01 + ch * 0.5],
    [bore + ch * 0.5, 0.01],
    [landIn, 0.01],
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

function build() {
  const mk = materials();
  const M = {
    exterior: mk.steel('#c3c6c9'),
    interior: mk.steel('#c9ccd0', 0.4),
    bolas: mk.ball(),
    jaula: mk.poly('#2b2f2b'),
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
  const e1 = etch('LA BALINERA · DAC25520037 · 25 × 52 × 37', R.recess + 0.02, R.od - ch, R.half + 0.001, {fontPx: 38});
  e1.userData.part = 'exterior';
  outer.add(e1);
  all.push(e1);

  // dos medias pistas interiores, cada una con su hilera de bolas y su jaula; giran con el eje
  const halves = [1, -1].map((s) => {
    const g = new THREE.Group();
    root.add(g);
    const ring = new THREE.Group();
    g.add(ring);
    add(ring, s > 0 ? lathe(innerHalfProfile()) : mirrored(lathe(innerHalfProfile())), M.interior, 'interior');
    if (s > 0) {
      const e2 = etch('DAC25520037', R.bore + ch, R.landIn - ch, R.half + 0.001, {fontPx: 30});
      e2.userData.part = 'interior';
      ring.add(e2);
      all.push(e2);
    }
    const cage = new THREE.Group();
    g.add(cage);
    const cageRow = new THREE.Group();
    cageRow.position.z = s * R.row;
    cage.add(cageRow);
    add(cageRow, cageRibbon({Z: G.Z, rc: R.rc, ball: R.ball, s, w: 0.16, t: 0.07, gap: 0.03, bridge: 0.2}), M.jaula, 'jaula');
    const ballGeo = new THREE.SphereGeometry(R.ball, 36, 24);
    const balls = [];
    for (let j = 0; j < G.Z; j++) {
      const a = ((j + (s > 0 ? 0 : 0.5)) / G.Z) * Math.PI * 2;
      const holder = new THREE.Group();
      cageRow.add(holder);
      balls.push({holder, b: add(holder, ballGeo, M.bolas, 'bolas'), a});
    }
    return {s, g, ring, cage, balls};
  });

  const seals = new THREE.Group();
  root.add(seals);
  const sealF = add(seals, lathe(sealProfile(), 96), M.sellos, 'sellos');
  const sealB = add(seals, mirrored(lathe(sealProfile(), 96)), M.sellos, 'sellos');

  const C = {
    outer: caps(outerProfile(), M.corte),
    innerF: caps(innerHalfProfile(), M.corte),
    innerB: caps(innerHalfProfile(), M.corte, -1),
    sealF: caps(sealProfile(), M.corteSello),
    sealB: caps(sealProfile(), M.corteSello, -1),
  };
  for (const c of Object.values(C)) root.add(c);
  const modes = createModes({
    partMats: {exterior: [M.exterior], interior: [M.interior], bolas: [M.bolas], jaula: [M.jaula], sellos: [M.sellos]},
    cuttable: [M.exterior, M.interior, M.jaula, M.sellos],
    xrayMats: [M.exterior, M.sellos],
    all,
  });

  const update = ({pose, focus = null, focusK = 0, section = false, xray = 0, explode: e = 0, sellos = 0}) => {
    modes.setSection(section);
    modes.setXray(xray);
    modes.setGhost(focusK > 0.001 ? focus : null, focusK);
    // desarmado: el aro exterior queda; cada mitad sale con su hilera de bolas y su jaula; los sellos más afuera
    for (const h of halves) {
      h.g.position.z = h.s * 2.9 * e;
      h.ring.rotation.z = pose.inner;
      h.cage.rotation.z = pose.cage;
      for (const b of h.balls) {
        b.holder.position.copy(polar(R.rc * (1 + 0.12 * e), b.a, 0));
        b.b.rotation.z = pose.ball;
      }
    }
    halves[1].ring.position.z = -0.9 * e;
    halves[0].ring.position.z = 0.9 * e;
    sealF.position.z = 5.0 * e;
    sealB.position.z = -5.0 * e;
    seals.visible = sellos > 0.5;
    C.outer.visible = C.innerF.visible = C.innerB.visible = section;
    C.sealF.visible = C.sealB.visible = section && seals.visible;
    C.innerF.position.z = halves[0].g.position.z + halves[0].ring.position.z;
    C.innerB.position.z = halves[1].g.position.z + halves[1].ring.position.z;
    C.sealF.position.z = sealF.position.z;
    C.sealB.position.z = sealB.position.z;
  };
  return {root, update};
}

const pct = (kin.cage * 100).toFixed(1).replace('.', ',');
export default {
  file: 'balinera-dac25520037',
  ref: 'DAC25520037',
  title: 'Balinera de rueda DAC',
  subtitle: 'DAC25520037 · 25 × 52 × 37 MM · 2 HILERAS DE BOLAS · CONTACTO ANGULAR',
  dims: {
    d: {letter: 'd', name: 'DIÁMETRO INTERIOR', note: 'Va en la punta de eje', mm: G.d},
    D: {letter: 'D', name: 'DIÁMETRO EXTERIOR', note: 'La manzana o mangueta', mm: G.D},
    B: {letter: 'B', name: 'ANCHO', note: 'Las dos hileras juntas', mm: G.B},
  },
  dimsNote: 'VIENE SELLADA A LOS DOS LADOS',
  parts: [
    {key: 'exterior', label: 'ARO EXTERIOR'},
    {key: 'interior', label: 'ARO INTERIOR ×2'},
    {key: 'bolas', label: 'BOLAS ×24'},
    {key: 'jaula', label: 'JAULAS'},
    {key: 'sellos', label: 'SELLOS'},
  ],
  element: {singular: 'BOLA', plural: 'BOLAS'},
  kin,
  dmRace: G.dm - G.Dw,
  rpm: 1000,
  rpmHigh: 1500,
  rpmMax: 2000,
  motorNote: 'RUEDA DE CARRO A ~120 KM/H',
  slow: 25,
  kinNote: `Las jaulas y las bolas dan la vuelta al ${pct} % de la velocidad del eje (por hilera: 12 bolas).`,
  about: 'Rodamiento de doble hilera de bolas de contacto angular para ruedas de carro: aguanta el peso del vehículo y los empujes laterales en las curvas, en los dos sentidos. Va armado, engrasado y sellado de por vida.',
  facts: [['24', 'BOLAS'], ['≈35°', 'CONTACTO'], ['2', 'HILERAS']],
  factsNote: 'RUEDAS DELANTERAS Y TRASERAS',
  footer: 'MODELO DE ESTUDIO · MEDIDAS NOMINALES · GEOMETRÍA INTERNA APROXIMADA',
  size: R.od,
  camScale: 1.12,
  camZ: 0,
  explodeZoom: 0.55,
  dimGeo: {bore: R.bore, od: R.od, zFront: R.half, zBack: -R.half},
  tour: {focus: ['bolas', 'jaula', 'interior']},
  labels: [
    {part: 'exterior', name: 'ARO EXTERIOR', sub: 'UNO SOLO, CON DOS PISTAS', at: (p, e) => polar(2.45, 140 * D2R, R.half)},
    {part: 'interior', name: 'ARO INTERIOR', sub: 'PARTIDO EN DOS MITADES', at: (p, e) => polar(1.46, 215 * D2R + p.inner, R.half + 3.8 * e)},
    {part: 'bolas', name: 'BOLAS', sub: '2 HILERAS × 12', at: (p, e) => polar(R.rc * (1 + 0.12 * e), p.cage + Math.PI * 0.85, R.row + 2.9 * e)},
    {part: 'jaula', name: 'JAULAS', sub: 'POLIAMIDA · UNA POR HILERA', at: (p, e) => polar(R.rc + 0.1, p.cage + Math.PI * 1.55, R.row + 0.45 + 2.9 * e)},
    {part: 'sellos', name: 'SELLOS', sub: 'CAUCHO · AGUA Y POLVO AFUERA', at: (p, e) => polar(2.0, 30 * D2R, R.half - 0.02 + 5 * e), when: (bl) => bl.sellos > 0.5},
    {part: 'pista', name: 'DOS PISTAS', sub: 'UNA POR HILERA DE BOLAS', at: () => polar(R.rc + R.groove * 0.98, 52 * D2R, R.row), when: (bl) => bl.corte > 0.5},
  ],
  build,
};
