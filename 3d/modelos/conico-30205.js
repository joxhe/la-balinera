// Ficha del rodamiento de rodillos cónicos 30205: d 25, D 52, T 16,25 mm (cono B 15, copa C 13). Se desarma en dos:
// la copa (aro exterior) y el cono (aro interior) con sus 15 rodillos y la jaula de ventanas. Los rodillos son troncos
// de cono cuyo vértice cae en el eje; empujan contra la pestaña grande del cono. Geometría interna aproximada a partir
// de las medidas de catálogo (ángulo de contacto ≈ 14°). Unidades de escena: 1 = 10 mm; eje sobre z.
import * as THREE from 'three';
import {polar} from '../kit-balinera/film.js';
import {adder, caps, createModes, etch, lathe, materials} from '../kit-balinera/geo.js';
import {rollingKin} from '../kit-balinera/kin.js';

const D2R = Math.PI / 180;
const G = {d: 25, D: 52, T: 16.25, B: 15, C: 13, Z: 15, Dw: 6.4, dm: 38.5, alpha: 14 * D2R};
const kin = rollingKin(G);
const T2 = G.T / 20; // media anchura total (0,8125)
const ZB = -T2; // cara trasera del cono (pestaña grande)
const ZF = ZB + G.B / 10; // cara delantera del cono
const ZCB = T2; // cara trasera de la copa
const ZCF = ZCB - G.C / 10; // cara delantera de la copa
const ch = 0.05;

// rodillo: eje inclinado γ hacia el vértice, extremo grande atrás (contra la pestaña)
const gam = 12.5 * D2R;
const ROL = {rc: G.dm / 20, zc: -0.04, L: 1.2, r1: 0.34, r2: 0.3};
const dir = [-Math.sin(gam), Math.cos(gam)]; // (r, z) a lo largo del rodillo, hacia el extremo chico
const nrm = [Math.cos(gam), Math.sin(gam)]; // normal hacia la copa
const at = (s, off) => [ROL.rc + dir[0] * s + nrm[0] * off, ROL.zc + dir[1] * s + nrm[1] * off];
const CUP_L = at(-ROL.L / 2, ROL.r1);
const CUP_S = at(ROL.L / 2, ROL.r2);
const CONE_L = at(-ROL.L / 2, -ROL.r1);
const CONE_S = at(ROL.L / 2, -ROL.r2);
const lineAt = (p, q, z) => p[0] + ((q[0] - p[0]) * (z - p[1])) / (q[1] - p[1]);
const R = {bore: G.d / 20, od: G.D / 20, cupFront: lineAt(CUP_L, CUP_S, ZCF), cupBack: lineAt(CUP_L, CUP_S, ZCB)};
const RIB = [CONE_L[0] + nrm[0] * 0.23, CONE_L[1] + nrm[1] * 0.23]; // pestaña grande
const SRIB = [CONE_S[0] + nrm[0] * 0.08, CONE_S[1] + nrm[1] * 0.08]; // pestaña chica
const BIG = at(-ROL.L / 2 - 0.06, 0.12); // anillo grande de la jaula
const SMALL = at(ROL.L / 2 + 0.06, 0.12); // anillo chico de la jaula

function coneProfile() {
  return [
    [RIB[0], ZB + ch],
    [RIB[0], RIB[1]],
    CONE_L,
    CONE_S,
    SRIB,
    [SRIB[0], ZF - ch],
    [SRIB[0] - ch, ZF],
    [R.bore + ch, ZF],
    [R.bore, ZF - ch],
    [R.bore, ZB + ch],
    [R.bore + ch, ZB],
    [RIB[0] - ch, ZB],
    [RIB[0], ZB + ch],
  ];
}
function cupProfile() {
  return [
    [R.od, ZCF + ch],
    [R.od, ZCB - ch],
    [R.od - ch, ZCB],
    [R.cupBack + ch, ZCB],
    [R.cupBack, ZCB - ch * 0.6],
    [R.cupFront, ZCF + ch * 0.6],
    [R.cupFront + ch, ZCF],
    [R.od - ch, ZCF],
    [R.od, ZCF + ch],
  ];
}

function build() {
  const mk = materials();
  const M = {
    exterior: mk.steel('#c3c6c9'),
    interior: mk.steel('#c9ccd0', 0.4),
    rodillos: new THREE.MeshStandardMaterial({color: '#d8dbdf', roughness: 0.2, metalness: 1, envMapIntensity: 0.85}),
    jaula: new THREE.MeshStandardMaterial({color: '#a5a8a4', roughness: 0.5, metalness: 0.85, envMapIntensity: 0.5, side: THREE.DoubleSide}),
    corte: mk.cut(),
  };
  M.jaula.userData.double = true;
  const all = [];
  const add = adder(all);
  const root = new THREE.Group();

  // copa: fija
  const cup = new THREE.Group();
  root.add(cup);
  add(cup, lathe(cupProfile()), M.exterior, 'exterior');
  const e1 = etch('LA BALINERA · 30205', R.cupBack + 0.06, R.od - ch, ZCB + 0.001, {fontPx: 44});
  e1.userData.part = 'exterior';
  cup.add(e1);
  all.push(e1);

  // cono: gira con el eje
  const cone = new THREE.Group();
  root.add(cone);
  add(cone, lathe(coneProfile()), M.interior, 'interior');
  const e2 = etch('30205 · 25 MM', R.bore + ch, SRIB[0] - ch, ZF + 0.001, {fontPx: 30});
  e2.userData.part = 'interior';
  cone.add(e2);
  all.push(e2);

  // jaula y rodillos: giran a la velocidad de la jaula
  const cage = new THREE.Group();
  root.add(cage);
  const rolGeo = new THREE.CylinderGeometry(ROL.r2, ROL.r1, ROL.L, 40, 1);
  // un bisel en cada extremo del rodillo: tapas un poco más chicas
  const capGeoS = new THREE.CylinderGeometry(ROL.r2 - 0.04, ROL.r2, 0.03, 40);
  const capGeoL = new THREE.CylinderGeometry(ROL.r1, ROL.r1 - 0.04, 0.03, 40);
  const rollers = [];
  const up = new THREE.Vector3(0, 1, 0);
  for (let j = 0; j < G.Z; j++) {
    const a = (j / G.Z) * Math.PI * 2;
    const holder = new THREE.Group();
    cage.add(holder);
    const er = new THREE.Vector3(Math.cos(a), Math.sin(a), 0);
    const d3 = er.clone().multiplyScalar(dir[0]).add(new THREE.Vector3(0, 0, dir[1])).normalize();
    holder.quaternion.setFromUnitVectors(up, d3);
    const spinG = new THREE.Group();
    holder.add(spinG);
    add(spinG, rolGeo, M.rodillos, 'rodillos');
    add(spinG, capGeoS, M.rodillos, 'rodillos').position.y = ROL.L / 2 + 0.015;
    add(spinG, capGeoL, M.rodillos, 'rodillos').position.y = -ROL.L / 2 - 0.015;
    rollers.push({holder, spinG, a, er});
  }
  // jaula de ventanas: un anillo en cada extremo y una barra entre cada par de rodillos
  // en sentido antihorario: el lado externo subiendo
  const cageRing = (z, r, w) => lathe([[r + w, z - 0.03], [r + w, z + 0.03], [r - w, z + 0.03], [r - w, z - 0.03], [r + w, z - 0.03]], 96);
  add(cage, cageRing(BIG[1], BIG[0] + 0.03, 0.13), M.jaula, 'jaula');
  add(cage, cageRing(SMALL[1], SMALL[0], 0.12), M.jaula, 'jaula');
  const barGeo = new THREE.BoxGeometry(0.12, ROL.L + 0.16, 0.05);
  for (let j = 0; j < G.Z; j++) {
    const a = ((j + 0.5) / G.Z) * Math.PI * 2;
    const er = new THREE.Vector3(Math.cos(a), Math.sin(a), 0);
    const d3 = er.clone().multiplyScalar(dir[0]).add(new THREE.Vector3(0, 0, dir[1])).normalize();
    const bar = add(cage, barGeo, M.jaula, 'jaula');
    const mid = at(0, 0.12);
    bar.position.copy(er.clone().multiplyScalar(mid[0])).add(new THREE.Vector3(0, 0, mid[1]));
    // la barra a lo largo del rodillo, con su cara plana mirando hacia afuera
    const m = new THREE.Matrix4().makeBasis(new THREE.Vector3(-Math.sin(a), Math.cos(a), 0), d3, er.clone().multiplyScalar(nrm[0]).add(new THREE.Vector3(0, 0, nrm[1])).normalize());
    bar.quaternion.setFromRotationMatrix(m);
  }

  const C = {cup: caps(cupProfile(), M.corte), cone: caps(coneProfile(), M.corte)};
  for (const c of Object.values(C)) root.add(c);
  const modes = createModes({
    partMats: {exterior: [M.exterior], interior: [M.interior], rodillos: [M.rodillos], jaula: [M.jaula]},
    cuttable: [M.exterior, M.interior, M.jaula],
    xrayMats: [M.exterior],
    all,
  });

  const update = ({pose, focus = null, focusK = 0, section = false, xray = 0, explode: e = 0}) => {
    modes.setSection(section);
    modes.setXray(xray);
    modes.setGhost(focusK > 0.001 ? focus : null, focusK);
    cone.rotation.z = pose.inner;
    cage.rotation.z = pose.cage;
    // desarmado: la copa sale hacia adelante; el cono hacia atrás; los rodillos se abren
    cup.position.z = 2.7 * e;
    cone.position.z = -1.9 * e;
    cage.position.z = 0.35 * e;
    for (const r of rollers) {
      const p = at(0, 0);
      r.holder.position.copy(r.er.clone().multiplyScalar(p[0] + 0.45 * e)).add(new THREE.Vector3(0, 0, p[1]));
      r.spinG.rotation.y = pose.ball;
    }
    C.cup.visible = C.cone.visible = section;
    C.cup.position.z = cup.position.z;
    C.cone.position.z = cone.position.z;
  };
  return {root, update};
}

const pct = (kin.cage * 100).toFixed(1).replace('.', ',');
export default {
  file: 'rodamiento-30205',
  ref: '30205',
  title: 'Rodamiento de rodillos cónicos',
  subtitle: '30205 · 25 × 52 × 16,25 MM · 15 RODILLOS · CONTACTO ≈ 14°',
  dims: {
    d: {letter: 'd', name: 'DIÁMETRO INTERIOR', note: 'Donde entra el eje', mm: G.d},
    D: {letter: 'D', name: 'DIÁMETRO EXTERIOR', note: 'La copa', mm: G.D},
    B: {letter: 'B', name: 'ANCHO TOTAL (T)', note: 'Cono y copa armados', mm: G.T},
  },
  dimsNote: 'SE DESARMA EN DOS: COPA Y CONO',
  parts: [
    {key: 'exterior', label: 'COPA'},
    {key: 'interior', label: 'CONO'},
    {key: 'rodillos', label: 'RODILLOS ×15'},
    {key: 'jaula', label: 'JAULA'},
  ],
  element: {singular: 'RODILLO', plural: 'RODILLOS'},
  kin,
  dmRace: 32,
  rpm: 1000,
  rpmHigh: 1800,
  rpmMax: 3000,
  motorNote: 'RUEDA DE CARRO A ~120 KM/H',
  slow: 30,
  kinNote: `La jaula y los rodillos dan la vuelta al ${pct} % de la velocidad del eje.`,
  about: 'Rodamiento de una hilera de rodillos cónicos: aguanta cargas radiales grandes y axiales en un sentido. Se monta en pareja y se desarma: la copa va aparte del cono con sus rodillos. Clásico en ruedas, diferenciales y cajas.',
  facts: [['15', 'RODILLOS'], ['≈14°', 'CONTACTO'], ['2', 'PARTES']],
  factsNote: 'COPA · CONO CON RODILLOS Y JAULA',
  footer: 'MODELO DE ESTUDIO · MEDIDAS NOMINALES · GEOMETRÍA INTERNA APROXIMADA',
  size: R.od,
  dimGeo: {bore: R.bore, od: R.od, zFront: ZCB, zBack: ZB, zBore: ZF + 0.01, topBack: RIB[0]},
  tour: {focus: ['rodillos', 'jaula', 'interior']},
  labels: [
    {part: 'exterior', name: 'COPA', sub: 'ARO EXTERIOR · VA APARTE', at: (p, e) => polar(2.45, 140 * D2R, ZCB + 2.7 * e)},
    {part: 'interior', name: 'CONO', sub: 'ARO INTERIOR · GIRA CON EL EJE', at: (p, e) => polar(1.4, 215 * D2R + p.inner, ZF - 1.9 * e)},
    {part: 'rodillos', name: 'RODILLOS CÓNICOS', sub: '15 · APUNTAN A UN MISMO VÉRTICE', at: (p, e) => polar(ROL.rc + 0.45 * e, p.cage + (2 * Math.PI * 9) / 15, ROL.zc + 0.35 * e)},
    {part: 'jaula', name: 'JAULA DE VENTANAS', sub: 'ACERO ESTAMPADO', at: (p, e) => polar(SMALL[0], p.cage + (2 * Math.PI * 12.5) / 15, 0.62 + 0.35 * e)},
    {part: 'pestana', name: 'PESTAÑA DEL CONO', sub: 'GUÍA LOS RODILLOS Y TOMA EL EMPUJE', at: () => polar(RIB[0] - 0.05, 50 * D2R, ZB + 0.08), when: (bl) => bl.corte > 0.5},
  ],
  build,
};
