import type { ReactNode } from "react";

/** Clases compartidas del sistema visual (brand book La Balinera). */
export const cls = {
  h2: "font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.02] font-bold tracking-[-0.02em] text-balance",
  lead: "text-[17px] leading-[1.65] sm:text-lg",
  btnBase:
    "inline-flex items-center justify-center gap-2.5 rounded-md font-semibold transition-colors duration-200",
  btnDark: "bg-bosque text-marfil hover:bg-bosque-hover hover:text-marfil",
  btnMoss: "bg-musgo-claro font-bold text-bosque hover:bg-musgo-claro-hover hover:text-bosque",
  btnGhostDark: "border border-marfil/35 text-marfil hover:border-marfil hover:bg-marfil/5",
  btnOutline:
    "border border-plata bg-white text-bosque hover:border-bosque hover:bg-bosque hover:text-marfil",
};

type EyebrowProps = {
  children: ReactNode;
  /** "light" = sobre fondo claro (musgo), "dark" = sobre verde bosque (musgo claro). */
  tone?: "light" | "dark";
  className?: string;
  as?: "p" | "h2";
  id?: string;
};

export function Eyebrow({ children, tone = "light", className = "", as = "p", id }: EyebrowProps) {
  const Tag = as;
  const color = tone === "dark" ? "text-musgo-claro" : "text-musgo";
  const line = tone === "dark" ? "bg-musgo-claro" : "bg-musgo";
  return (
    <Tag
      id={id}
      className={`m-0 inline-flex items-center gap-3 text-[13px] font-semibold tracking-[0.16em] uppercase ${color} ${className}`}
    >
      <span aria-hidden="true" className={`block h-0.5 w-8 ${line}`} />
      {children}
    </Tag>
  );
}
