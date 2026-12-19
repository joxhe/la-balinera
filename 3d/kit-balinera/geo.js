// Piezas y modos compartidos por los modelos de rodamientos (unidades de escena: 1 = 10 mm, eje del rodamiento en z).
// lathe(): torneado de un perfil (r, z) con aristas nítidas; capGeo(): la cara de corte de ese perfil; etch(): texto
// grabado en una cara; materiales de acero, caucho y corte; createModes(): aislar una pieza (las demás a vidrio),
// cortar un cuarto y rayos X.
import * as THREE from 'three';

const V3 = THREE.Vector3;

/** Polilínea con puntos extra a 0,015 de cada esquina: aristas nítidas con normales suaves en el resto. */
function crisp(pts) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [r0, z0] = pts[i];
    const [r1, z1] = pts[i + 1];
    const len = Math.hypot(r1 - r0, z1 - z0);
    out.push(new THREE.Vector2(r0, z0));
    if (len > 0.08 && !pts[i].arc) {
      const e = 0.015 / len;
      out.push(new THREE.Vector2(r0 + (r1 - r0) * e, z0 + (z1 - z0) * e));
      out.push(new THREE.Vector2(r1 - (r1 - r0) * e, z1 - (z1 - z0) * e));
    }
  }
  out.push(new THREE.Vector2(...pts[pts.length - 1]));
  return out;
}

/** Revoluciona un perfil cerrado (r, z), recorrido en sentido antihorario, alrededor del eje z. */
export function lathe(pts, seg = 120) {
  const g = new THREE.LatheGeometry(crisp(pts), seg);
  g.rotateX(Math.PI / 2);
  return g;
}

/** Puntos de una pista circular: arco de radio rg centrado en (rc, zc), recorrido de z0 a z1; side = -1 hacia el eje. */
export function arc({rc, zc = 0, rg, side, z0, z1, n = 18}) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const z = z0 + ((z1 - z0) * i) / n;
    const dz = z - zc;
    const p = [rc + side * Math.sqrt(Math.max(0, rg * rg - dz * dz)), z];
    p.arc = true;
    pts.push(p);
  }
  return pts;
}

/** Cara de corte de un perfil (r, z) sobre el semiplano x = 0 (y > 0) o y = 0 (x > 0). */
export function capGeo(profile, plane, zSign = 1) {
  const pts = profile.slice(0, -1).map(([r, z]) => new THREE.Vector2(zSign * z, r));
  const tris = THREE.ShapeUtils.triangulateShape(pts, []);
  const pos = [];
  for (const tri of tris)
    for (const i of tri) {
      const z = pts[i].x;
      const r = pts[i].y;
      if (plane === 'x') pos.push(0, r, z);
      else pos.push(r, 0, z);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

/** Grupo con las dos caras de corte de un perfil (se muestran solo en modo corte). */
export function caps(profile, mat, zSign = 1) {
  const g = new THREE.Group();
  for (const plane of ['x', 'y']) g.add(new THREE.Mesh(capGeo(profile, plane, zSign), mat));
  g.visible = false;
  return g;
}

/** Texto grabado en arco sobre una cara, como anillo plano entre r0 y r1 a la altura z. */
export function etch(text, r0, r1, z, {fontPx = 40, repeat = 2, size = 2048, flip = false} = {}) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = size;
  const g = cv.getContext('2d');
  g.translate(size / 2, size / 2);
  g.fillStyle = 'rgba(40,48,40,0.55)';
  g.font = `700 ${fontPx}px Inter, system-ui, sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const rMax = r1 * 1.02;
  const rPx = ((r0 + r1) / 2 / rMax) * (size / 2);
  for (let k = 0; k < repeat; k++) {
    const chars = [...text];
    const widths = chars.map((ch) => g.measureText(ch).width * 1.08);
    const total = widths.reduce((a, b) => a + b, 0);
    let a = (k / repeat) * Math.PI * 2 - total / rPx / 2;
    for (let i = 0; i < chars.length; i++) {
      const aa = a + widths[i] / rPx / 2;
      g.save();
      g.rotate(aa);
      g.translate(0, -rPx);
      g.fillText(chars[i], 0, 0);
      g.restore();
      a += widths[i] / rPx;
    }
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const mat = new THREE.MeshBasicMaterial({map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4});
  const mesh = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 120), mat);
  const uv = mesh.geometry.attributes.uv;
  const p = mesh.geometry.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / (2 * rMax) + 0.5, p.getY(i) / (2 * rMax) + 0.5);
  mesh.position.z = z;
  if (flip) mesh.rotation.y = Math.PI;
  mesh.userData.decal = true;
  return mesh;
}

/** Materiales de la casa. */
export function materials() {
  const steel = (color, roughness = 0.42, env = 0.55) => new THREE.MeshStandardMaterial({color, roughness, metalness: 1, envMapIntensity: env});
  return {
    steel,
    rubber: (color = '#1d3a1d') => new THREE.MeshStandardMaterial({color, roughness: 0.82, metalness: 0}),
    poly: (color = '#2a2d2a') => new THREE.MeshStandardMaterial({color, roughness: 0.6, metalness: 0, side: THREE.DoubleSide}),
    ball: () => new THREE.MeshStandardMaterial({color: '#dfe2e6', roughness: 0.14, metalness: 1, envMapIntensity: 0.9}),
    cut: () => new THREE.MeshStandardMaterial({color: '#d9dbd4', roughness: 0.62, metalness: 0.35, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1}),
    cutRubber: () => new THREE.MeshStandardMaterial({color: '#2b4a2b', roughness: 0.85, metalness: 0, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1}),
  };
}

/**
 * Modos de vista compartidos.
 * partMats: {pieza: [materiales]} · cuttable: materiales que se cortan · xrayMats: los que pasan a vidrio en rayos X ·
 * all: mallas (para los textos grabados, que siguen a su pieza).
 */
export function createModes({partMats, cuttable, xrayMats, all}) {
  const CLIPS = [new THREE.Plane(new V3(-1, 0, 0), 0), new THREE.Plane(new V3(0, -1, 0), 0)];
  const ACC = new THREE.Color('#A3C46B');
  let sectionNow = null;
  const setSection = (on) => {
    if (on === sectionNow) return;
    sectionNow = on;
    for (const m of cuttable) {
      m.clippingPlanes = on ? CLIPS : null;
      m.clipIntersection = true;
      m.side = on || m.userData.double ? THREE.DoubleSide : THREE.FrontSide;
      m.needsUpdate = true;
    }
    for (const o of all)
      if (o.userData.decal) {
        o.material.clippingPlanes = on ? CLIPS : null;
        o.material.clipIntersection = true;
        o.material.needsUpdate = true;
      }
  };
  const ghostState = {};
  const setGhost = (focus, k) => {
    for (const [p, mats] of Object.entries(partMats)) {
      const ghost = focus && p !== focus ? k : 0;
      const glow = focus === p ? k : 0;
      for (const m of mats) m.emissive?.copy(ACC).multiplyScalar(0.12 * glow);
      const prev = ghostState[p] ?? -1;
      if (Math.abs(prev - ghost) < 1e-3) continue;
      ghostState[p] = ghost;
      for (const m of mats) {
        m.transparent = ghost > 0.001 || m.userData.xray > 0.001;
        m.opacity = Math.min(1 - 0.86 * ghost, 1 - 0.8 * (m.userData.xray ?? 0));
        m.depthWrite = ghost < 0.5 && (m.userData.xray ?? 0) < 0.5;
        m.needsUpdate = true;
      }
      for (const o of all) if (o.userData.decal && o.userData.part === p) o.material.opacity = 1 - ghost;
    }
  };
  let xrayNow = 0;
  const setXray = (k) => {
    if (Math.abs(k - xrayNow) < 1e-3) return;
    xrayNow = k;
    for (const m of xrayMats) {
      m.userData.xray = k;
      m.transparent = k > 0.001;
      m.opacity = 1 - 0.8 * k;
      m.depthWrite = k < 0.5;
      m.needsUpdate = true;
    }
  };
  return {setSection, setGhost, setXray};
}

/** Agrega una malla con sombras, la anota con su pieza y la guarda en `all`. */
export const adder = (all) => (parent, geo, mat, part) => {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true;
  m.receiveShadow = true;
  m.userData.part = part;
  parent.add(m);
  all.push(m);
  return m;
};
