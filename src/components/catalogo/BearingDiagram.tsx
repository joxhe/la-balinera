import { useId, type CSSProperties, type ReactNode } from "react";

export type Cota = "d" | "D" | "B";

/** Qué se dibuja: cada categoría del catálogo usa uno. */
export type TipoDibujo =
  | "bolas"
  | "doble"
  | "conico"
  | "agujas"
  | "axial"
  | "sello"
  | "cruceta"
  | "chumacera";

type Props = {
  /** Las tres medidas de la referencia, en mm (d, D/L y B/H según el tipo). */
  d: number;
  D: number;
  B: number;
  tipo: TipoDibujo;
  /** Letra que se muestra para cada cota (p. ej. L en chumaceras, H en axiales). */
  letras: Record<Cota, string>;
  /** Cota resaltada; las otras se atenúan. */
  resaltada: Cota | null;
  /** Giro de bolas y rodillos (se apaga con "reducir movimiento"). */
  animar: boolean;
  ariaLabel: string;
};

/* Paleta del brand book */
const BOSQUE = "#0E270E";
const MUSGO = "#4A7417";
const MUSGO_CLARO = "#A3C46B";
const MARFIL = "#F4F2EB";
const FUENTE = "var(--font-league-spartan), sans-serif";

/* Proyección: la cara frontal es una elipse (vista de tres cuartos) y el ancho
   se proyecta hacia la derecha a la mitad de escala. */
const CX = 96;
const CY = 108;
const R = 70;
const K = 0.6;
const PROF = 0.5;

const r2 = (x: number) => Math.round(x * 100) / 100;
const clamp = (x: number, min: number, max: number) => Math.min(max, Math.max(min, x));

/** Geometría animable: atributo (respaldo) + la misma propiedad en CSS, que hace la transición. */
function geo<T extends Record<string, number>>(valores: T): T & { style: CSSProperties } {
  const style: Record<string, string> = {};
  for (const [k, v] of Object.entries(valores)) style[k] = `${r2(v)}px`;
  return { ...valores, style: style as CSSProperties };
}

const mover = (x: number, y: number): CSSProperties => ({
  transform: `translate(${r2(x)}px, ${r2(y)}px)`,
});

/* ---------------------------------------------------------------- piezas */

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-cuerpo`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="0.22" stopColor="#E6E7E3" />
        <stop offset="0.6" stopColor="#B4B7B3" />
        <stop offset="0.88" stopColor="#8A8E8A" />
        <stop offset="1" stopColor="#70746F" />
      </linearGradient>
      <linearGradient id={`${id}-cara`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="0.55" stopColor="#DCDDD9" />
        <stop offset="1" stopColor="#A3A6A2" />
      </linearGradient>
      <linearGradient id={`${id}-hueco`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#121512" />
        <stop offset="1" stopColor="#3F443F" />
      </linearGradient>
      <radialGradient id={`${id}-bola`} cx="0.35" cy="0.3" r="0.75">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="0.35" stopColor="#DCDDD9" />
        <stop offset="1" stopColor="#5E625E" />
      </radialGradient>
      <linearGradient id={`${id}-rodillo`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="0.5" stopColor="#C9CBC7" />
        <stop offset="1" stopColor="#7C807C" />
      </linearGradient>
      <linearGradient id={`${id}-goma`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5C615C" />
        <stop offset="0.5" stopColor="#333733" />
        <stop offset="1" stopColor="#191C19" />
      </linearGradient>
      <linearGradient id={`${id}-caraGoma`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#555A55" />
        <stop offset="1" stopColor="#1E211E" />
      </linearGradient>
    </defs>
  );
}

/** Sombra en el piso, como en las ilustraciones de catálogo. */
function Sombra({ x, ancho, y = CY + R + 7 }: { x: number; ancho: number; y?: number }) {
  return (
    <ellipse className="lb-g" fill="rgba(14,39,14,0.10)" {...geo({ cx: x, cy: y, rx: ancho / 2, ry: 6 })} />
  );
}

/** Cilindro visto de tres cuartos: cara trasera, cuerpo y siluetas (la cara frontal va aparte). */
function Cilindro({ x, w, r, fill }: { x: number; w: number; r: number; fill: string }) {
  return (
    <>
      <ellipse className="lb-g" fill={fill} stroke={BOSQUE} strokeWidth={1.5} {...geo({ cx: x + w, cy: CY, rx: r * K, ry: r })} />
      <rect className="lb-g" fill={fill} {...geo({ x, y: CY - r, width: w, height: 2 * r })} />
      <rect className="lb-g" fill={BOSQUE} {...geo({ x, y: CY - r - 0.75, width: w, height: 1.5 })} />
      <rect className="lb-g" fill={BOSQUE} {...geo({ x, y: CY + r - 0.75, width: w, height: 1.5 })} />
    </>
  );
}

/** Anillo de la cara frontal (elipse). */
function Cara({ x = CX, r, fill, stroke = BOSQUE, sw = 1.5, dash }: { x?: number; r: number; fill: string; stroke?: string; sw?: number; dash?: string }) {
  return (
    <ellipse
      className="lb-g"
      fill={fill}
      stroke={stroke}
      strokeWidth={sw}
      strokeDasharray={dash}
      {...geo({ cx: x, cy: CY, rx: r * K, ry: r })}
    />
  );
}

/**
 * Agujero: fondo oscuro y, si el tubo es corto, se ve el otro lado.
 * `interior` se dibuja dentro del agujero (p. ej. las agujas que recubren la pared).
 */
function Agujero({ id, x = CX, rb, w, interior }: { id: string; x?: number; rb: number; w: number; interior?: ReactNode }) {
  return (
    <>
      <clipPath id={`${id}-agujero`}>
        <ellipse className="lb-g" {...geo({ cx: x, cy: CY, rx: rb * K, ry: rb })} />
      </clipPath>
      <ellipse className="lb-g" fill={`url(#${id}-hueco)`} {...geo({ cx: x, cy: CY, rx: rb * K, ry: rb })} />
      {interior && <g clipPath={`url(#${id}-agujero)`}>{interior}</g>}
      <ellipse
        className="lb-g"
        clipPath={`url(#${id}-agujero)`}
        fill="#FFFFFF"
        {...geo({ cx: x + w, cy: CY, rx: rb * K, ry: rb })}
      />
      <ellipse className="lb-g" fill="none" stroke={BOSQUE} strokeWidth={1.75} {...geo({ cx: x, cy: CY, rx: rb * K, ry: rb })} />
    </>
  );
}

/** Gira sus hijos alrededor del eje, en el plano de la cara frontal. */
function Giro({ x = CX, animar, dur = "16s", children }: { x?: number; animar: boolean; dur?: string; children: ReactNode }) {
  return (
    <g className="lb-g" style={{ transform: `translate(${r2(x)}px, ${CY}px) scale(${K}, 1)` }}>
      <g>
        {animar && (
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur={dur} repeatCount="indefinite" />
        )}
        {children}
      </g>
    </g>
  );
}

/** Esferas (bolas o puntas de aguja) que giran y siguen viéndose redondas. */
function Esferas({ n, rc, r, fill, animar, dur = "16s", sw = 1 }: { n: number; rc: number; r: number; fill: string; animar: boolean; dur?: string; sw?: number }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        return (
          <g key={i} className="lb-g" style={mover(rc * Math.cos(a), rc * Math.sin(a))}>
            <g>
              {animar && (
                <animateTransform attributeName="transform" type="rotate" from="0" to="-360" dur={dur} repeatCount="indefinite" />
              )}
              <g transform={`scale(${r2(1 / K)}, 1)`}>
                <circle className="lb-g" cx={0} cy={0} fill={fill} stroke={BOSQUE} strokeWidth={sw} {...geo({ r })} />
              </g>
            </g>
          </g>
        );
      })}
    </>
  );
}

/* ---------------------------------------------------------------- cotas */

function Flecha({ x, y, dir }: { x: number; y: number; dir: "izq" | "der" | "arriba" | "abajo" }) {
  const puntos = {
    izq: "0,0 7,-3.5 7,3.5",
    der: "0,0 -7,-3.5 -7,3.5",
    arriba: "0,0 -3.5,7 3.5,7",
    abajo: "0,0 -3.5,-7 3.5,-7",
  }[dir];
  return <polygon className="lb-g" points={puntos} style={mover(x, y)} />;
}

function CotaH({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <>
      <rect className="lb-g" {...geo({ x: x1, y: y - 0.8, width: Math.max(0, x2 - x1), height: 1.6 })} />
      <Flecha x={x1} y={y} dir="izq" />
      <Flecha x={x2} y={y} dir="der" />
    </>
  );
}

function CotaV({ x, y1, y2 }: { x: number; y1: number; y2: number }) {
  return (
    <>
      <rect className="lb-g" {...geo({ x: x - 0.8, y: y1, width: 1.6, height: Math.max(0, y2 - y1) })} />
      <Flecha x={x} y={y1} dir="arriba" />
      <Flecha x={x} y={y2} dir="abajo" />
    </>
  );
}

function Letra({ x, y, children, anchor = "middle", color = BOSQUE, halo = false }: { x: number; y: number; children: string; anchor?: "middle" | "start" | "end"; color?: string; halo?: boolean }) {
  return (
    <text
      className="lb-g"
      x={0}
      y={0}
      textAnchor={anchor}
      fontFamily={FUENTE}
      fontWeight={700}
      fontSize={16}
      fill={color}
      // El halo oscuro deja leer la letra tanto sobre el agujero oscuro como sobre fondo blanco.
      stroke={halo ? BOSQUE : "none"}
      strokeWidth={halo ? 3 : 0}
      strokeLinejoin="round"
      paintOrder="stroke"
      style={mover(x, y)}
    >
      {children}
    </text>
  );
}

function Guia({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={r2(x1)} y1={r2(y1)} x2={r2(x2)} y2={r2(y2)} stroke={MUSGO} strokeWidth={1} strokeDasharray="3 3" />;
}

type CotasProps = {
  rb: number;
  w: number;
  r?: number;
  letras: Record<Cota, string>;
  op: (c: Cota) => number;
  /** Dónde poner la cota d: dentro del agujero (por defecto). */
};

/** Cotas comunes de las piezas anulares: D a la izquierda, d dentro del agujero, B arriba. */
function CotasAnulares({ rb, w, r = R, letras, op }: CotasProps) {
  const xD = CX - r * K - 14;
  const yB = CY - r - 12;
  return (
    <>
      <g className="lb-dim" fill={MUSGO} style={{ opacity: op("D") }}>
        <Guia x1={CX} y1={CY - r} x2={xD - 4} y2={CY - r} />
        <Guia x1={CX} y1={CY + r} x2={xD - 4} y2={CY + r} />
        <CotaV x={xD} y1={CY - r} y2={CY + r} />
        <Letra x={xD - 6} y={CY + 6} anchor="end">
          {letras.D}
        </Letra>
      </g>
      <g className="lb-dim" style={{ opacity: op("d") }}>
        <g fill={MUSGO_CLARO} stroke={BOSQUE} strokeWidth={0.75}>
          <CotaV x={CX} y1={CY - rb} y2={CY + rb} />
        </g>
        <Letra x={CX - 5} y={CY + 6} anchor="end" color={MARFIL} halo>
          {letras.d}
        </Letra>
      </g>
      <g className="lb-dim" fill={MUSGO} style={{ opacity: op("B") }}>
        <Guia x1={CX} y1={CY - r} x2={CX} y2={yB - 4} />
        <Guia x1={CX + w} y1={CY - r} x2={CX + w} y2={yB - 4} />
        <CotaH x1={CX} x2={CX + w} y={yB} />
        <Letra x={CX + w + 8} y={yB + 5} anchor="start">
          {letras.B}
        </Letra>
      </g>
    </>
  );
}

/* ---------------------------------------------------------------- dibujos */

type DibujoProps = Props & { id: string; op: (c: Cota) => number };

/** Rodamientos de anillos: bolas, doble hilera, cónicos y agujas. */
function Anular({ id, tipo, d, D, B, letras, op, animar }: DibujoProps) {
  const agujas = tipo === "agujas";
  const conico = tipo === "conico";
  const rb = clamp((R * d) / D, 18, 60);
  const w = clamp((B / D) * 2 * R * PROF, 10, 92);
  const sec = R - rb;
  // Agujas: casquillo delgado sin anillo interior; el resto, aro exterior e interior.
  const Ro = agujas ? R - 5 : R - (conico ? 0.22 : 0.27) * sec;
  const Ri = agujas ? rb : rb + 0.27 * sec;
  const rc = (Ro + Ri) / 2;
  const hueco = Ro - Ri;

  // Corte en el aro exterior que deja ver los elementos de perfil.
  const bandaH = clamp(hueco * 0.85, 8, 20);
  const x0 = CX + R * K * 0.6;
  const x1 = CX + w - 3;
  const conCorte = (tipo === "doble" || conico) && x1 - x0 >= 18;
  const yBanda = CY - R + 1.5;

  return (
    <>
      <Sombra x={CX + w / 2} ancho={2 * R * K + w + 24} />
      <Cilindro x={CX} w={w} r={R} fill={`url(#${id}-cuerpo)`} />

      {conCorte && (
        <g>
          <rect
            className="lb-g"
            fill={`url(#${id}-hueco)`}
            stroke={BOSQUE}
            strokeWidth={1.25}
            {...geo({ x: x0, y: yBanda, width: x1 - x0, height: bandaH })}
          />
          {tipo === "doble" &&
            [0.27, 0.73].map((f) => (
              <circle
                key={f}
                className="lb-g"
                fill={`url(#${id}-bola)`}
                stroke={BOSQUE}
                strokeWidth={1}
                {...geo({
                  cx: x0 + (x1 - x0) * f,
                  cy: yBanda + bandaH / 2,
                  r: Math.max(2.5, Math.min(bandaH / 2 - 1.5, (x1 - x0) / 4 - 1)),
                })}
              />
            ))}
          {conico && (
            <polygon
              points={`${r2(x0 + 3)},${r2(yBanda + bandaH * 0.3)} ${r2(x1 - 3)},${r2(yBanda + bandaH * 0.1)} ${r2(x1 - 3)},${r2(yBanda + bandaH * 0.9)} ${r2(x0 + 3)},${r2(yBanda + bandaH * 0.72)}`}
              fill={`url(#${id}-rodillo)`}
              stroke={BOSQUE}
              strokeWidth={1}
              strokeLinejoin="round"
            />
          )}
        </g>
      )}

      {/* Cara frontal */}
      <Cara r={R} fill={`url(#${id}-cara)`} />
      <Cara r={Ro} fill={`url(#${id}-hueco)`} sw={1} />
      {!agujas && !conico && <Cara r={rc} fill="none" stroke={MUSGO_CLARO} sw={2.5} />}

      <Giro animar={animar} dur={agujas ? "10s" : "16s"}>
        {conico
          ? Array.from({ length: 14 }, (_, i) => {
              const largo = hueco * 0.86;
              const alto = clamp(((2 * Math.PI * rc) / 14) * 0.55, 4, 12);
              return (
                <g key={i} transform={`rotate(${r2((i * 360) / 14)})`}>
                  <rect
                    className="lb-g"
                    rx={2}
                    fill={`url(#${id}-rodillo)`}
                    stroke={BOSQUE}
                    strokeWidth={1}
                    {...geo({ x: rc - largo / 2, y: -alto / 2, width: largo, height: alto })}
                  />
                </g>
              );
            })
          : agujas
            ? (() => {
                const r = clamp((hueco / 2) * 0.8, 2.5, 9);
                const n = clamp(Math.round((2 * Math.PI * rc) / (2 * r * 1.18)), 10, 34);
                return <Esferas n={n} rc={rc} r={r} fill={`url(#${id}-rodillo)`} animar={animar} dur="10s" sw={0.8} />;
              })()
            : (() => {
                const r = clamp(hueco * 0.4, 3, 10);
                const n = clamp(Math.round((2 * Math.PI * rc) / (hueco * 1.25)), 7, 14);
                return <Esferas n={n} rc={rc} r={r} fill={`url(#${id}-bola)`} animar={animar} />;
              })()}
      </Giro>

      {!agujas && <Cara r={Ri} fill={`url(#${id}-cara)`} />}
      <Agujero
        id={id}
        rb={rb}
        w={w}
        interior={
          agujas
            ? // Las agujas recubren la pared del agujero: se ven de punta a punta, a lo largo del eje.
              Array.from({ length: 16 }, (_, i) => {
                const fi = (i / 16) * Math.PI * 2;
                return (
                  <rect
                    key={i}
                    className="lb-g"
                    rx={1.2}
                    fill={`url(#${id}-rodillo)`}
                    stroke={BOSQUE}
                    strokeWidth={0.5}
                    {...geo({ x: CX + rb * K * Math.cos(fi), y: CY + rb * Math.sin(fi) - 1.3, width: w, height: 2.6 })}
                  />
                );
              })
            : undefined
        }
      />
      <CotasAnulares rb={rb} w={w} letras={letras} op={op} />
    </>
  );
}

/** Axial (de empuje): dos arandelas con las bolas entre ellas. */
function Axial({ id, d, D, B, letras, op, animar }: DibujoProps) {
  const rb = clamp((R * d) / D, 22, 58);
  // El alto se exagera un poco para que quepan las bolas entre las arandelas.
  const w = clamp((B / D) * 2 * R * PROF * 1.4, 26, 80);
  const t = w * 0.28;
  const rc = (R + rb) / 2;
  const rBola = clamp(Math.min(((w - 2 * t) / 2) * 0.95, (R - rb) * 0.3), 3, 11);
  const n = clamp(Math.round((2 * Math.PI * rc) / (rBola * 2.6)), 8, 16);
  // Corte de un cuarto (arriba a la derecha) en la arandela delantera, para ver las bolas.
  const corte = `M0 0 H262 V206 H0 Z M${r2(CX)} ${r2(CY - R - 3)} H${r2(CX + w + R * K + 4)} V${CY} H${r2(CX)} Z`;

  return (
    <>
      <Sombra x={CX + w / 2} ancho={2 * R * K + w + 24} />
      <clipPath id={`${id}-corte`}>
        <path d={corte} clipRule="evenodd" />
      </clipPath>
      {/* Arandela trasera */}
      <Cilindro x={CX + w - t} w={t} r={R} fill={`url(#${id}-cuerpo)`} />
      <Cara x={CX + w - t} r={R} fill={`url(#${id}-cara)`} />
      <Cara x={CX + w - t} r={rb} fill={`url(#${id}-hueco)`} />
      {/* Bolas */}
      <Giro x={CX + w / 2} animar={animar}>
        <Esferas n={n} rc={rc} r={rBola} fill={`url(#${id}-bola)`} animar={animar} />
      </Giro>
      {/* Arandela delantera, con el corte */}
      <g clipPath={`url(#${id}-corte)`}>
        <Cilindro x={CX} w={t} r={R} fill={`url(#${id}-cuerpo)`} />
        <Cara r={R} fill={`url(#${id}-cara)`} />
        <Cara r={rb + (R - rb) * 0.5} fill="none" stroke="#9A9D99" sw={1} />
        <Agujero id={id} rb={rb} w={w} />
      </g>
      {/* Bordes del corte */}
      <line x1={CX} y1={CY - R} x2={CX} y2={CY - rb} stroke={BOSQUE} strokeWidth={1.5} />
      <line x1={r2(CX + rb * K)} y1={CY} x2={r2(CX + R * K)} y2={CY} stroke={BOSQUE} strokeWidth={1.5} />
      <CotasAnulares rb={rb} w={w} letras={letras} op={op} />
    </>
  );
}

/** Retén (sello TC): cuerpo de caucho, labio y resorte. */
function Sello({ id, d, D, B, letras, op }: DibujoProps) {
  const rb = clamp((R * d) / D, 20, 58);
  const w = clamp((B / D) * 2 * R * PROF, 8, 40);
  const sec = R - rb;

  return (
    <>
      <Sombra x={CX + w / 2} ancho={2 * R * K + w + 24} />
      <Cilindro x={CX} w={w} r={R} fill={`url(#${id}-goma)`} />
      <Cara r={R} fill={`url(#${id}-caraGoma)`} />
      <Cara r={R - 5} fill="none" stroke="#9A9D99" sw={1.25} />
      <Cara r={rb + sec * 0.5} fill="#2A2E2A" sw={1} />
      <Cara r={rb + sec * 0.22} fill="none" stroke={MUSGO_CLARO} sw={3} dash="2 1.6" />
      <Cara r={rb + 3} fill={`url(#${id}-caraGoma)`} sw={1} />
      <Agujero id={id} rb={rb} w={w} />
      <CotasAnulares rb={rb} w={w} letras={letras} op={op} />
    </>
  );
}

/** Cruceta: cruz con cuatro copas (vista de frente). */
function Cruceta({ id, d, D, B, letras, op }: DibujoProps) {
  const cx = 160;
  const cy = 104;
  const L = 166; // largo dibujado entre extremos de copas
  const hc = clamp((d / D) * L, 26, 56); // diámetro de las copas horizontales
  const hc2 = clamp((B / D) * L, 26, 56); // diámetro de las copas verticales
  const copa = 30; // largo de cada copa
  const brazo = Math.min(hc, hc2) * 0.62;
  const izq = cx - L / 2;
  const der = cx + L / 2;
  const arriba = cy - L / 2;
  const abajo = cy + L / 2;
  const cuerpo = `url(#${id}-cuerpo)`;
  const cara = `url(#${id}-cara)`;

  return (
    <>
      <ellipse fill="rgba(14,39,14,0.10)" cx={cx} cy={abajo + 6} rx={70} ry={5} />
      {/* Brazos */}
      <rect x={izq + copa - 2} y={cy - brazo / 2} width={L - 2 * copa + 4} height={brazo} fill={cuerpo} stroke={BOSQUE} strokeWidth={1.5} />
      <rect x={cx - brazo / 2} y={arriba + copa - 2} width={brazo} height={L - 2 * copa + 4} fill={cara} stroke={BOSQUE} strokeWidth={1.5} />
      {/* Centro con grasera */}
      <rect x={cx - brazo * 0.85} y={cy - brazo * 0.85} width={brazo * 1.7} height={brazo * 1.7} rx={6} fill={cara} stroke={BOSQUE} strokeWidth={1.75} />
      <circle cx={cx} cy={cy} r={5} fill="#B9BBBC" stroke={BOSQUE} strokeWidth={1.25} />
      {/* Copas horizontales */}
      {[izq, der - copa].map((x) => (
        <g key={x}>
          <rect className="lb-g" rx={4} fill={cuerpo} stroke={BOSQUE} strokeWidth={1.5} {...geo({ x, y: cy - hc / 2, width: copa, height: hc })} />
          <rect className="lb-g" fill="rgba(255,255,255,0.55)" {...geo({ x: x + 3, y: cy - hc / 2 + 4, width: copa - 6, height: 3 })} />
        </g>
      ))}
      {/* Copas verticales */}
      {[arriba, abajo - copa].map((y) => (
        <rect key={y} className="lb-g" rx={4} fill={cara} stroke={BOSQUE} strokeWidth={1.5} {...geo({ x: cx - hc2 / 2, y, width: hc2, height: copa })} />
      ))}

      {/* L */}
      <g className="lb-dim" fill={MUSGO} style={{ opacity: op("D") }}>
        <CotaH x1={izq} x2={der} y={abajo - copa / 2} />
        <Letra x={der + 8} y={abajo - copa / 2 + 5} anchor="start">
          {letras.D}
        </Letra>
      </g>
      {/* d: copa horizontal derecha */}
      <g className="lb-dim" fill={MUSGO} style={{ opacity: op("d") }}>
        <CotaV x={der + 12} y1={cy - hc / 2} y2={cy + hc / 2} />
        <Letra x={der + 20} y={cy + 6} anchor="start">
          {letras.d}
        </Letra>
      </g>
      {/* B: copa vertical de arriba */}
      <g className="lb-dim" fill={MUSGO} style={{ opacity: op("B") }}>
        <CotaH x1={cx - hc2 / 2} x2={cx + hc2 / 2} y={arriba - 8} />
        <Letra x={cx + hc2 / 2 + 8} y={arriba - 3} anchor="start">
          {letras.B}
        </Letra>
      </g>
    </>
  );
}

/** Chumacera de piso (tipo UCP): soporte con base y el rodamiento de inserción. */
function Chumacera({ id, d, D, B, letras, op, animar }: DibujoProps) {
  const C = 112;
  const CYc = 86;
  const rb = clamp((92 * d) / D, 12, 28);
  const rPista = rb + 7;
  const rExt = 36;
  const rc = (rPista + rExt) / 2;
  const rBola = clamp((rExt - rPista) / 2 - 1, 3, 6);
  const ancho = clamp((184 * B) / D, 16, 64);
  const xI = 266 - ancho / 2;
  const cuerpo = `url(#${id}-cuerpo)`;
  const cara = `url(#${id}-cara)`;

  return (
    <>
      <ellipse fill="rgba(14,39,14,0.10)" cx={C} cy={184} rx={100} ry={5} />
      <ellipse fill="rgba(14,39,14,0.10)" cx={266} cy={184} rx={36} ry={5} />
      {/* Soporte */}
      <path d="M 52 156 L 67 124 A 58 58 0 1 1 157 124 L 172 156 Z" fill={cara} stroke={BOSQUE} strokeWidth={2} strokeLinejoin="round" />
      <rect x={20} y={156} width={184} height={22} rx={3} fill={cuerpo} stroke={BOSQUE} strokeWidth={2} />
      <rect x={32} y={162} width={22} height={10} rx={5} fill="#2A2E2A" stroke={BOSQUE} strokeWidth={1.25} />
      <rect x={170} y={162} width={22} height={10} rx={5} fill="#2A2E2A" stroke={BOSQUE} strokeWidth={1.25} />
      <rect x={108} y={20} width={8} height={10} fill="#B9BBBC" stroke={BOSQUE} strokeWidth={1.25} />
      <circle cx={C} cy={17} r={4} fill="#B9BBBC" stroke={BOSQUE} strokeWidth={1.25} />
      {/* Rodamiento de inserción */}
      <circle cx={C} cy={CYc} r={42} fill={cuerpo} stroke={BOSQUE} strokeWidth={1.5} />
      <circle cx={C} cy={CYc} r={rExt} fill={`url(#${id}-hueco)`} stroke={BOSQUE} strokeWidth={1.25} />
      <g style={{ transformOrigin: `${C}px ${CYc}px` }} className={animar ? "lb-spin" : undefined}>
        {Array.from({ length: 10 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 36} ${C} ${CYc})`}>
            <circle className="lb-g" cy={CYc} fill={`url(#${id}-bola)`} stroke={BOSQUE} strokeWidth={1} {...geo({ cx: C + rc, r: rBola })} />
          </g>
        ))}
      </g>
      <circle className="lb-g" cx={C} cy={CYc} fill={cara} stroke={BOSQUE} strokeWidth={1.5} {...geo({ r: rPista })} />
      <circle className="lb-g" cx={C} cy={CYc} fill={`url(#${id}-hueco)`} stroke={BOSQUE} strokeWidth={2} {...geo({ r: rb })} />

      {/* Vista lateral */}
      <rect x={226} y={156} width={80} height={22} rx={3} fill={cuerpo} stroke={BOSQUE} strokeWidth={2} />
      <path d="M 242 156 L 242 58 Q 242 28 266 28 Q 290 28 290 58 L 290 156 Z" fill={cara} stroke={BOSQUE} strokeWidth={2} />
      <rect className="lb-g" y={CYc - 42} height={84} rx={2} fill={cuerpo} stroke={BOSQUE} strokeWidth={1.5} {...geo({ x: xI, width: ancho })} />
      <rect className="lb-g" fill={`url(#${id}-hueco)`} stroke={BOSQUE} strokeWidth={1.25} strokeDasharray="4 3" {...geo({ x: xI, width: ancho, y: CYc - rb, height: 2 * rb })} />

      {/* d */}
      <g className="lb-dim" fill={MUSGO_CLARO} style={{ opacity: op("d") }}>
        <CotaH x1={C - rb} x2={C + rb} y={CYc} />
        <Letra x={C} y={CYc - 5} color={MARFIL}>
          {letras.d}
        </Letra>
      </g>
      {/* L */}
      <g className="lb-dim" fill={MUSGO} style={{ opacity: op("D") }}>
        <Guia x1={20} y1={180} x2={20} y2={198} />
        <Guia x1={204} y1={180} x2={204} y2={198} />
        <CotaH x1={20} x2={204} y={193} />
        <Letra x={210} y={198} anchor="start">
          {letras.D}
        </Letra>
      </g>
      {/* B */}
      <g className="lb-dim" fill={MUSGO} style={{ opacity: op("B") }}>
        <CotaH x1={xI} x2={xI + ancho} y={14} />
        <Letra x={xI + ancho + 8} y={19} anchor="start">
          {letras.B}
        </Letra>
      </g>
    </>
  );
}

/**
 * Ilustración técnica de la referencia: vista de tres cuartos con metal sombreado, los
 * elementos internos y las cotas. Las bolas y rodillos giran despacio y, al cambiar de
 * referencia, el dibujo toma sus proporciones. Proporciones aproximadas: guía visual, no plano.
 */
export function BearingDiagram(props: Props) {
  const id = `lb${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const op = (c: Cota) => (props.resaltada && props.resaltada !== c ? 0.2 : 1);
  const dibujo: DibujoProps = { ...props, id, op };

  let contenido: ReactNode;
  switch (props.tipo) {
    case "axial":
      contenido = <Axial {...dibujo} />;
      break;
    case "sello":
      contenido = <Sello {...dibujo} />;
      break;
    case "cruceta":
      contenido = <Cruceta {...dibujo} />;
      break;
    case "chumacera":
      contenido = <Chumacera {...dibujo} />;
      break;
    default:
      contenido = <Anular {...dibujo} />;
  }

  // Crucetas y chumaceras usan un lienzo más ancho; las piezas anulares, uno más ajustado.
  const ancho = props.tipo === "cruceta" || props.tipo === "chumacera" ? 320 : 262;

  return (
    <svg viewBox={`0 0 ${ancho} 206`} width="100%" role="img" aria-label={props.ariaLabel} className="block">
      <Defs id={id} />
      {contenido}
    </svg>
  );
}
