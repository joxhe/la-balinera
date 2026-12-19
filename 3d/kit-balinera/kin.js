// Cinemática de rodamientos (aro exterior fijo, eje girando con el aro interior) y formatos de número.
// Fórmulas clásicas de frecuencias de rodamientos: dependen del diámetro del elemento rodante Dw, el diámetro
// primitivo dm, el número de elementos Z y el ángulo de contacto α.

/** Factores por vuelta del eje: jaula (FTF), giro propio de cada elemento (BSF), pasos por aro (BPFO, BPFI). */
export function rollingKin({Dw, dm, Z, alpha = 0}) {
  const k = (Dw / dm) * Math.cos(alpha);
  const cage = 0.5 * (1 - k);
  return {
    cage,
    spin: (dm / (2 * Dw)) * (1 - k * k),
    bpfo: Z * cage,
    bpfi: Z * (1 - cage),
  };
}

/** Pose para un ángulo del eje θ: el aro interior gira con el eje, la jaula con su factor, cada elemento sobre sí. */
export const poseOf = (kin, theta) => ({inner: theta, cage: theta * kin.cage, ball: -theta * kin.spin});

/** Lecturas para una velocidad del eje (rpm). dmRace: diámetro de la pista del aro interior (mm). */
export function readoutsOf(kin, rpm, dmRace) {
  const f = rpm / 60;
  return {
    rpm,
    cage: rpm * kin.cage,
    ballSpin: rpm * kin.spin,
    bpfo: f * kin.bpfo,
    bpfi: f * kin.bpfi,
    vInner: (Math.PI * dmRace * f) / 1000,
  };
}

/** mm → pulgadas en fracción, redondeado al 1/32" más cercano (igual que en el catálogo del sitio). */
export function pulgadas(mm) {
  const n32 = Math.round((mm / 25.4) * 32);
  const e = Math.floor(n32 / 32);
  let n = n32 % 32;
  let d = 32;
  while (n > 0 && n % 2 === 0) {
    n /= 2;
    d /= 2;
  }
  if (n === 0) return `${e}″`;
  return e > 0 ? `${e} ${n}/${d}″` : `${n}/${d}″`;
}

export const fmt = (x, dec = 0) => x.toLocaleString('es-CO', {minimumFractionDigits: dec, maximumFractionDigits: dec});
export const fmtMm = (x) => x.toLocaleString('es-CO', {maximumFractionDigits: 2});
