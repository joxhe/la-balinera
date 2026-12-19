// El estudio: fondo marfil del brand book, un piso apenas más oscuro con la sombra suave, luz de estudio y un entorno
// de cajas claras y oscuras para que el acero tenga reflejos. frame(st, cam) pone el modelo en pose y dibuja.
import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';

const V3 = THREE.Vector3;
export const COL = {bg: '#F4F2EB', floor: '#ECE9DF', shadow: '#0E270E'};
export function createStage({canvas, MD}) {
  // el modelo parado sobre su canto, flotando un poco sobre el piso
  // k: escala de cámara (niebla, sombra, sol); el piso sigue al tamaño real de la pieza
  const k = MD.camScale ?? MD.size / 2.6;
  const FLOOR = MD.floor ?? -MD.size - 0.55 * (MD.size / 2.6);
  const renderer = new THREE.WebGLRenderer({canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance'});
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.VSMShadowMap;
  renderer.localClippingEnabled = true;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(COL.bg);
  scene.fog = new THREE.Fog(COL.bg, 26 * k, 60 * k);
  const camera = new THREE.PerspectiveCamera(28, 16 / 9, 0.05, 200);
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, {type: THREE.HalfFloatType, samples: 8}));
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new OutputPass());

  // entorno: cajas de luz alrededor, para que el acero refleje un estudio y no el vacío
  {
    const env = new THREE.Scene();
    env.background = new THREE.Color('#d9d9d5');
    const box = (w, h, pos, k) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({color: new THREE.Color(1, 1, 0.985).multiplyScalar(k), side: THREE.DoubleSide}));
      m.position.copy(pos);
      m.lookAt(0, 0, 0);
      env.add(m);
    };
    box(14, 14, new V3(0, 16, 3), 2.6);
    box(4, 16, new V3(-14, 4, 8), 3.0);
    box(4, 16, new V3(14, 3, -5), 2.0);
    box(20, 3, new V3(0, 2, 16), 1.4);
    box(6, 6, new V3(6, -4, 12), 0.9);
    // un piso oscuro y dos paneles oscuros: el acero necesita contraste para leerse como acero
    const floor = new THREE.Mesh(new THREE.CircleGeometry(60, 32), new THREE.MeshBasicMaterial({color: '#3e413e', side: THREE.DoubleSide}));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -6;
    env.add(floor);
    const dark = (w, h, pos) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({color: '#2c2f2c', side: THREE.DoubleSide}));
      m.position.copy(pos);
      m.lookAt(0, 0, 0);
      env.add(m);
    };
    dark(8, 10, new V3(12, 2, 10));
    dark(10, 6, new V3(-6, 1, -14));
    const pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(env, 0.03).texture;
    scene.environmentIntensity = 1.0;
    pm.dispose();
  }
  const SUN_DIR = new V3(-0.4, 0.85, 0.5).normalize();
  const sun = new THREE.DirectionalLight('#fffaf0', 2.2);
  sun.castShadow = true;
  const EXT = 7 * k * (MD.shadowScale ?? 1);
  Object.assign(sun.shadow.camera, {left: -EXT, right: EXT, top: EXT, bottom: -EXT, near: 1, far: 60 * k});
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 12;
  sun.shadow.blurSamples = 20;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.01;
  sun.position.copy(SUN_DIR).multiplyScalar(24 * k);
  scene.add(sun, sun.target);
  scene.add(new THREE.HemisphereLight('#fffefa', '#d6d6d1', 0.6));

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshBasicMaterial({color: COL.floor}));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = FLOOR;
  scene.add(floor);
  const shade = new THREE.Mesh(
    new THREE.PlaneGeometry(400, 400),
    new THREE.ShadowMaterial({color: COL.shadow, opacity: 0.22, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8}),
  );
  shade.rotation.x = -Math.PI / 2;
  shade.position.y = FLOOR;
  shade.receiveShadow = true;
  scene.add(shade);

  const bearing = MD.build();
  scene.add(bearing.root);

  const size = {w: 1600, h: 900};
  const resize = (w, h, pr) => {
    size.w = w;
    size.h = h;
    renderer.setPixelRatio(pr);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(pr);
    composer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };

  // cam: {tx, ty, tz, az, el (radianes), d, sx, sy (px)}; el objetivo es relativo al centro del rodamiento
  const frame = (st, cam) => {
    bearing.update(st);
    camera.position.set(cam.tx + cam.d * Math.cos(cam.el) * Math.sin(cam.az), cam.ty + cam.d * Math.sin(cam.el), cam.tz + cam.d * Math.cos(cam.el) * Math.cos(cam.az));
    camera.lookAt(cam.tx, cam.ty, cam.tz);
    camera.setViewOffset(size.w, size.h, -(cam.sx ?? 0), -(cam.sy ?? 0), size.w, size.h);
    camera.updateMatrixWorld();
    composer.render();
  };
  const pv = new V3();
  const project = (x, y, z) => {
    pv.set(x, y, z).project(camera);
    if (pv.z > 1) return null;
    return [(pv.x * 0.5 + 0.5) * size.w, (-pv.y * 0.5 + 0.5) * size.h];
  };
  const setQuality = ({samples, shadow}) => {
    if (samples !== undefined)
      for (const t of [composer.renderTarget1, composer.renderTarget2]) {
        t.samples = samples;
        t.dispose();
      }
    if (shadow !== undefined) {
      sun.shadow.mapSize.set(shadow, shadow);
      sun.shadow.map?.dispose();
      sun.shadow.map = null;
    }
  };
  return {renderer, scene, camera, bearing, composer, sun, resize, frame, project, size, setQuality};
}
