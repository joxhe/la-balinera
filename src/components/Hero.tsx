"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Circle } from "lucide-react";
import { WA_GENERAL, searchReferencias } from "@/lib/site-data";

export function Hero() {
  const [query, setQuery] = useState("");

  const resultados = useMemo(() => searchReferencias(query), [query]);
  const sinResultados = query.trim().length >= 2 && resultados.length === 0;

  return (
    <section id="inicio" className="border-b border-line-soft bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-12 px-5 py-16 pb-14">
        <div className="min-w-75 flex-1 basis-105">
          <div className="mb-5.5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[13px] font-bold tracking-wide text-brand uppercase">
            <span className="block h-1.5 w-1.5 rounded-full bg-accent" />
            Desde 1980 en Sucre
          </div>
          <h1 className="mb-5 text-[34px] leading-[1.05] font-extrabold tracking-tight text-ink text-balance sm:text-[44px] lg:text-[54px]">
            Almacén La Balinera
          </h1>
          <p className="mb-7.5 max-w-140 text-lg leading-relaxed text-ink-soft text-pretty">
            Más de 40 años surtiendo al sector industrial, agrícola, automotriz y de
            motocicletas en Sucre, Córdoba, Bolívar y Magdalena.
          </p>
          <div className="mb-7.5 flex flex-wrap gap-3">
            <a
              href={WA_GENERAL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[11px] bg-brand px-6.5 py-4 text-base font-bold text-white shadow-[0_6px_20px_rgba(14,110,58,.25)] hover:bg-brand-dark"
            >
              Cotizar por WhatsApp
            </a>
            <a
              href="#productos"
              className="rounded-[11px] border-[1.5px] border-line bg-white px-6.5 py-4 text-base font-bold text-ink hover:border-brand hover:text-brand"
            >
              Ver productos
            </a>
          </div>

          <div className="relative mb-7 max-w-140">
            <div className="flex items-center gap-2.5 rounded-xl border-[1.5px] border-line bg-surface-alt py-1 pl-4 focus-within:border-brand">
              <Circle size={14} strokeWidth={2.5} className="flex-none text-ink-soft" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Busca tu referencia (ej. 6203, UCP204, DAC25520037)"
                className="min-w-0 flex-1 bg-transparent py-3 text-base text-ink outline-none"
              />
              <a
                href={WA_GENERAL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-none rounded-[9px] bg-ink px-4 py-2.5 text-sm font-bold text-white hover:bg-brand"
              >
                Pedir ayuda
              </a>
            </div>

            {resultados.length > 0 && (
              <div className="absolute top-full right-0 left-0 z-20 mt-2 overflow-hidden rounded-xl border border-line bg-white shadow-[0_16px_40px_rgba(17,24,39,.14)]">
                {resultados.map((r) => (
                  <a
                    key={r.ref}
                    href={r.wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3.5 border-b border-[#F1F4F3] px-4 py-3.5 text-ink last:border-b-0 hover:bg-surface hover:text-brand"
                  >
                    <span className="min-w-0">
                      <span className="block text-[15px] font-extrabold tracking-tight">
                        {r.ref}
                      </span>
                      <span className="block text-[13px] text-ink-soft">
                        {r.cat} · {r.medida}
                      </span>
                    </span>
                    <span className="flex-none text-[13px] font-bold text-brand">Cotizar →</span>
                  </a>
                ))}
              </div>
            )}

            {sinResultados && (
              <div className="absolute top-full right-0 left-0 z-20 mt-2 rounded-xl border border-line bg-white p-4 text-[14.5px] text-ink-soft shadow-[0_16px_40px_rgba(17,24,39,.14)]">
                Sin coincidencias en el catálogo cargado.{" "}
                <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="font-bold">
                  Escríbenos por WhatsApp
                </a>{" "}
                y la buscamos por ti.
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-2.5 border-t border-line-soft pt-5.5">
            <span className="text-[15px] font-bold text-ink">Líderes en rodamiento</span>
            <span className="block h-1 w-1 rounded-full bg-line" />
            <span className="text-[15px] font-bold text-ink">2 sedes en Sincelejo</span>
            <span className="block h-1 w-1 rounded-full bg-line" />
            <span className="text-[15px] font-bold text-ink">Las mejores marcas</span>
          </div>
        </div>

        <div className="min-w-75 flex-1 basis-95">
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl border border-line bg-surface">
            <Image
              src="/images/mostrador_la_balinera.jpg"
              alt="Mostrador de Almacén La Balinera en Sincelejo"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
