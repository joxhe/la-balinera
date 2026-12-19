"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { medidasHref, productos, tiposFiltro, waLink } from "@/lib/site-data";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";
import { Reveal } from "./Reveal";
import { Eyebrow, cls } from "./ui";

type Tipo = (typeof tiposFiltro)[number];

// En móvil se muestran estas primeras líneas y el resto con "Ver más".
const VISIBLES_MOVIL = 6;

export function Productos() {
  const [tipo, setTipo] = useState<Tipo>("Todos");
  const [verTodos, setVerTodos] = useState(false);

  const filtrados = useMemo(
    () => (tipo === "Todos" ? productos : productos.filter((p) => p.tipo === tipo)),
    [tipo]
  );

  return (
    <section id="productos" className="bg-white">
      <div className="container-site py-14 sm:py-25">
        <Reveal className="mb-7 max-w-170 sm:mb-9">
          <Eyebrow className="mb-4">Productos</Eyebrow>
          <h2 className={`${cls.h2} mb-4 text-bosque`}>Líneas de producto</h2>
          <p className={`${cls.lead} text-grafito`}>
            Elige el tipo de rodamiento, abre la categoría y consulta las medidas en milímetros y
            pulgadas. Cada referencia abre WhatsApp con el mensaje ya escrito.
          </p>
        </Reveal>

        <div className="mb-6 flex flex-col gap-2.5 sm:mb-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <span
            id="filtro-sector"
            className="text-[13px] font-semibold tracking-[0.12em] text-grafito uppercase"
          >
            Filtrar por sector
          </span>
          <div role="group" aria-labelledby="filtro-sector" className="flex flex-wrap gap-2">
            {tiposFiltro.map((t) => {
              const activo = t === tipo;
              return (
                <button
                  key={t}
                  type="button"
                  aria-pressed={activo}
                  onClick={() => setTipo(t)}
                  className={`min-h-11 cursor-pointer rounded-full border px-4 text-sm font-semibold transition-colors sm:px-4.5 ${
                    activo
                      ? "border-bosque bg-bosque text-marfil"
                      : "border-borde-2 bg-white text-carbon hover:border-bosque"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        <p aria-live="polite" className="sr-only">
          {filtrados.length} líneas de producto
        </p>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(180px,1fr))] sm:gap-4">
          {filtrados.map((p, i) => {
            const tieneMedidas = p.medidas.length > 0;
            const ocultoEnMovil = !verTodos && i >= VISIBLES_MOVIL;
            return (
              <article
                key={p.slug}
                className={`flex flex-col overflow-hidden rounded-lg border border-borde bg-white transition-shadow duration-200 hover:shadow-[0_12px_32px_rgba(14,39,14,.08)] ${
                  ocultoEnMovil ? "max-sm:hidden" : ""
                }`}
              >
                <div className="relative aspect-square overflow-hidden bg-papel">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(max-width: 640px) 50vw, 220px"
                    className="object-cover"
                    style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined}
                  />
                </div>
                <div className="flex flex-col gap-1 px-3 pt-3 pb-2.5 sm:px-3.5 sm:pt-3.5 sm:pb-3">
                  <h3 className="font-display text-base leading-[1.2] font-semibold text-pretty text-bosque sm:text-[17px]">
                    {p.name}
                  </h3>
                  <span className="text-[12.5px] leading-snug text-grafito sm:text-[13px]">
                    {p.sub}
                  </span>
                </div>
                {/* Botones apilados: lado a lado no caben en tarjetas de ~180 px. */}
                <div className="mt-auto flex flex-col gap-1.5 px-2.5 pb-2.5 sm:gap-2 sm:px-3.5 sm:pb-3.5">
                  {tieneMedidas && (
                    <Link
                      href={medidasHref(p.slug)}
                      aria-label={`Ver medidas: ${p.name}`}
                      className="flex min-h-11 w-full items-center justify-center rounded-md bg-marfil px-2 text-[13px] font-semibold text-bosque transition-colors hover:bg-[#E6E3D9] sm:text-sm"
                    >
                      Medidas
                    </Link>
                  )}
                  <a
                    href={waLink(`Hola, necesito cotizar: ${p.name}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Cotizar ${p.name} por WhatsApp`}
                    className={`${cls.btnBase} ${cls.btnMoss} min-h-11 w-full gap-1.5 px-2 text-[13px] sm:text-sm`}
                  >
                    <WhatsAppIcon size={15} />
                    Cotizar
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {!verTodos && filtrados.length > VISIBLES_MOVIL && (
          <button
            type="button"
            onClick={() => setVerTodos(true)}
            className={`${cls.btnBase} ${cls.btnOutline} mt-4 min-h-12 w-full cursor-pointer text-[15px] sm:hidden`}
          >
            Ver más ({filtrados.length - VISIBLES_MOVIL})
          </button>
        )}
      </div>
    </section>
  );
}
