import type { CSSProperties } from "react";

export type Cota = "d" | "D" | "B";

type BearingDiagramProps = {
  /** Diámetro interior, exterior y ancho de la referencia que se dibuja (cualquier unidad). */
  d: number;
  D: number;
  B: number;
  /** Cota resaltada; las otras se atenúan. */
  resaltada: Cota | null;
  ariaLabel: string;
};

const R = 84; // radio exterior fijo de la vista frontal
const C = 110; // centro de la vista frontal
const n3 = (x: number) => Math.round(x * 1000) / 1000;

/**
 * Rodamiento de referencia para leer las medidas.
 * - Las bolas giran despacio y la pista interior más rápido (como un rodamiento real).
 * - Al cambiar de referencia el dibujo toma sus proporciones d/D y B/D con una transición.
 * Proporciones aproximadas: es una guía visual, no un plano técnico.
 */
export function BearingDiagram({ d, D, B, resaltada, ariaLabel }: BearingDiagramProps) {
  const rb = Math.max(20, Math.min(64, (R * d) / D)); // radio del agujero
  const w = R - rb; // sección del anillo
  const pista = 0.3 * w;
  const rc = (R + rb) / 2; // radio de los centros de las bolas
  const rBola = Math.max(3.5, Math.min(12, 0.18 * w));
  const ancho = Math.max(18, Math.min(120, (168 * B) / D)); // ancho B en la vista lateral
  const kb = ancho / 168;
  const bolaLateral = Math.min(rBola, ancho * 0.38) / 10;

  const origen = (x: number, y: number): CSSProperties => ({ transformOrigin: `${x}px ${y}px` });
  const op = (c: Cota) => (resaltada && resaltada !== c ? 0.2 : 1);
  const bola: CSSProperties = {
    ...origen(C, C),
    transform: `translateX(${n3(rc)}px) scale(${n3(rBola / 10)})`,
  };

  return (
    <svg viewBox="0 0 380 210" width="100%" role="img" aria-label={ariaLabel}>
      {/* Vista frontal */}
      <circle cx={C} cy={C} r={R} fill="#F4F2EB" stroke="#0E270E" strokeWidth={2} />
      <circle
        className="lb-m"
        cx={C}
        cy={C}
        r={R}
        fill="#FFFFFF"
        stroke="#0E270E"
        strokeWidth={1.5}
        style={{ ...origen(C, C), transform: `scale(${n3((R - pista) / R)})` }}
      />
      <circle
        className="lb-m"
        cx={C}
        cy={C}
        r={R}
        fill="#F4F2EB"
        stroke="#0E270E"
        strokeWidth={1.5}
        style={{ ...origen(C, C), transform: `scale(${n3((rb + pista) / R)})` }}
      />
      <circle
        className="lb-m"
        cx={C}
        cy={C}
        r={R}
        fill="#FFFFFF"
        stroke="#0E270E"
        strokeWidth={2}
        style={{ ...origen(C, C), transform: `scale(${n3(rb / R)})` }}
      />
      <g className="lb-spin-fast">
        <circle
          className="lb-m"
          cx={C}
          cy={C}
          r={3}
          fill="#4A7417"
          style={{ ...origen(C, C), transform: `translateX(${n3(rb + pista / 2)}px)` }}
        />
      </g>
      <g className="lb-spin" fill="#B9BBBC" stroke="#0E270E" strokeWidth={1.25}>
        {Array.from({ length: 10 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 36} ${C} ${C})`}>
            <circle className="lb-m" cx={C} cy={C} r={10} style={bola} />
          </g>
        ))}
      </g>

      {/* Cota d */}
      <g className="lb-dim" fill="#4A7417" style={{ opacity: op("d") }}>
        <line
          className="lb-m"
          x1={26}
          y1={C}
          x2={194}
          y2={C}
          stroke="#4A7417"
          strokeWidth={1.75}
          style={{ ...origen(C, C), transform: `scaleX(${n3(rb / R)})` }}
        />
        <polygon
          className="lb-m"
          points="26,110 34,106 34,114"
          style={{ transform: `translateX(${n3(R - rb)}px)` }}
        />
        <polygon
          className="lb-m"
          points="194,110 186,106 186,114"
          style={{ transform: `translateX(-${n3(R - rb)}px)` }}
        />
        <text
          x={C}
          y={102}
          textAnchor="middle"
          fontFamily="var(--font-league-spartan), sans-serif"
          fontWeight={700}
          fontSize={17}
          fill="#0E270E"
        >
          d
        </text>
      </g>

      {/* Cota D */}
      <g
        className="lb-dim"
        stroke="#4A7417"
        strokeWidth={1.75}
        fill="#4A7417"
        style={{ opacity: op("D") }}
      >
        <line x1={14} y1={26} x2={14} y2={194} />
        <polygon points="14,24 10,32 18,32" stroke="none" />
        <polygon points="14,196 10,188 18,188" stroke="none" />
        <line x1={14} y1={26} x2={110} y2={26} strokeDasharray="3 4" strokeWidth={1} />
        <line x1={14} y1={194} x2={110} y2={194} strokeDasharray="3 4" strokeWidth={1} />
        <text
          x={2}
          y={114}
          stroke="none"
          fontFamily="var(--font-league-spartan), sans-serif"
          fontWeight={700}
          fontSize={17}
          fill="#0E270E"
        >
          D
        </text>
      </g>

      {/* Vista lateral */}
      <rect
        className="lb-m"
        x={208}
        y={26}
        width={168}
        height={168}
        rx={3}
        fill="#F4F2EB"
        stroke="#0E270E"
        strokeWidth={2}
        style={{ ...origen(292, C), transform: `scaleX(${n3(kb)})` }}
      />
      <rect
        className="lb-m"
        x={208}
        y={26}
        width={168}
        height={168}
        fill="#FFFFFF"
        stroke="#0E270E"
        strokeWidth={1.5}
        strokeDasharray="4 4"
        style={{ ...origen(292, C), transform: `scale(${n3(kb)}, ${n3(rb / R)})` }}
      />
      {[-1, 1].map((s) => (
        <circle
          key={s}
          className="lb-m"
          cx={292}
          cy={C}
          r={10}
          fill="#B9BBBC"
          stroke="#0E270E"
          strokeWidth={1.25}
          style={{
            ...origen(292, C),
            transform: `translateY(${n3(s * rc)}px) scale(${n3(bolaLateral)})`,
          }}
        />
      ))}

      {/* Cota B */}
      <g className="lb-dim" fill="#4A7417" style={{ opacity: op("B") }}>
        <line
          className="lb-m"
          x1={208}
          y1={12}
          x2={376}
          y2={12}
          stroke="#4A7417"
          strokeWidth={1.75}
          style={{ ...origen(292, 12), transform: `scaleX(${n3(kb)})` }}
        />
        <polygon
          className="lb-m"
          points="208,12 216,8 216,16"
          style={{ transform: `translateX(${n3(84 * (1 - kb))}px)` }}
        />
        <polygon
          className="lb-m"
          points="376,12 368,8 368,16"
          style={{ transform: `translateX(-${n3(84 * (1 - kb))}px)` }}
        />
        <text
          className="lb-m"
          x={292}
          y={17}
          fontFamily="var(--font-league-spartan), sans-serif"
          fontWeight={700}
          fontSize={17}
          fill="#0E270E"
          style={{ transform: `translateX(${n3(84 * kb + 8)}px)` }}
        >
          B
        </text>
      </g>
    </svg>
  );
}
