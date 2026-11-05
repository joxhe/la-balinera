"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { CircleCheck, Search } from "lucide-react";
import { ISOLOGO_WHITE_SRC, WA_GENERAL, searchReferencias } from "@/lib/site-data";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";
import { cls } from "./ui";

const confianza = ["Líderes en rodamiento", "2 sedes en Sincelejo", "Las mejores marcas"];

export function Hero() {
  const [query, setQuery] = useState("");

  const resultados = useMemo(() => searchReferencias(query), [query]);
  const sinResultados = query.trim().length >= 2 && resultados.length === 0;

  return (
    <section id="inicio" className="relative bg-bosque text-marfil">
      {/* Isologo como marca de agua */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <Image
          src={ISOLOGO_WHITE_SRC}
          alt=""
          width={299}
          height={296}
          className="absolute -top-36 -right-44 w-205 max-w-none opacity-5"
        />
      </div>

      <div className="container-site relative flex flex-wrap items-center gap-14 pt-12 sm:pt-20">
        <div className="min-w-0 flex-[1_1_540px]">
          <p className="hero-in mb-6 inline-flex items-center gap-2.5 rounded-full border border-musgo-claro/40 px-3.5 py-2 text-[13px] font-semibold tracking-[0.14em] text-musgo-claro uppercase">
            <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-musgo-claro" />
            Desde 1980 en Sucre
          </p>
          <h1
            className="hero-in mb-5 font-display text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[0.98] font-bold tracking-[-0.025em] text-balance"
            style={{ animationDelay: "80ms" }}
          >
            Almacén La Balinera
          </h1>
          <p
            className="hero-in mb-8 max-w-140 text-base leading-[1.65] text-texto-claro sm:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            Más de 40 años surtiendo al sector industrial, agrícola, automotriz y de motocicletas
            en Sucre, Córdoba, Bolívar y Magdalena.
          </p>

          <div
            className="hero-in mb-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            style={{ animationDelay: "240ms" }}
          >
            <a
              href={WA_GENERAL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${cls.btnBase} ${cls.btnMoss} min-h-13.5 px-6.5 text-base`}
            >
              <WhatsAppIcon size={20} />
              Cotizar por WhatsApp
            </a>
            <a
              href="#productos"
              className={`${cls.btnBase} ${cls.btnGhostDark} min-h-13.5 px-6.5 text-base`}
            >
              Ver productos
            </a>
          </div>

          <div className="hero-in relative max-w-150" style={{ animationDelay: "320ms" }}>
            <div className="flex items-center gap-2 rounded-md bg-white py-1.5 pr-1.5 pl-4 ring-1 ring-marfil/20">
              <Search size={18} className="flex-none text-grafito" aria-hidden="true" />
              <input
                type="search"
                aria-label="Busca tu referencia"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Busca tu referencia (ej. 6203, UCP204, DAC25520037)"
                className="min-w-0 flex-1 bg-transparent px-1 py-3 text-base font-medium text-carbon outline-none placeholder:text-gris"
              />
              <a
                href={WA_GENERAL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${cls.btnBase} ${cls.btnDark} min-h-11 flex-none rounded px-4 text-[15px]`}
              >
                Pedir ayuda
              </a>
            </div>

            {resultados.length > 0 && (
              <div className="absolute top-full right-0 left-0 z-30 mt-2 overflow-hidden rounded-lg border border-borde bg-white shadow-[0_20px_44px_rgba(14,39,14,.22)]">
                {resultados.map((r) => (
                  <a
                    key={`${r.cat}-${r.ref}`}
                    href={r.wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3.5 border-b border-[#EEEBE3] px-4 py-3.5 text-carbon last:border-b-0 hover:bg-marfil"
                  >
                    <span className="min-w-0">
                      <span className="block font-display text-[17px] font-bold text-bosque">
                        {r.ref}
                      </span>
                      <span className="block text-[13px] text-grafito tabular-nums">
                        {r.cat} · {r.medida}
                      </span>
                    </span>
                    <span className="flex-none text-[13px] font-bold text-musgo">Cotizar →</span>
                  </a>
                ))}
              </div>
            )}

            {sinResultados && (
              <div className="absolute top-full right-0 left-0 z-30 mt-2 rounded-lg border border-borde bg-white p-4 text-[14.5px] leading-normal text-grafito shadow-[0_20px_44px_rgba(14,39,14,.22)]">
                Sin coincidencias en el catálogo cargado.{" "}
                <a
                  href={WA_GENERAL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-musgo hover:text-bosque"
                >
                  Escríbenos por WhatsApp
                </a>{" "}
                y la buscamos por ti.
              </div>
            )}
          </div>
        </div>

        <div className="hero-in min-w-0 flex-[1_1_420px]" style={{ animationDelay: "200ms" }}>
          <div className="relative aspect-4/3 overflow-hidden rounded-lg bg-carbon shadow-[0_30px_60px_rgba(0,0,0,.3)]">
            <Image
              src="/images/mostrador_la_balinera.jpg"
              alt="Mostrador de Almacén La Balinera en Sincelejo"
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="relative mt-14 border-t border-marfil/12 sm:mt-18">
        <ul className="container-site flex flex-col gap-3.5 py-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-11">
          {confianza.map((c) => (
            <li
              key={c}
              className="inline-flex items-center gap-3 font-display text-[19px] font-semibold text-marfil"
            >
              <CircleCheck size={22} strokeWidth={1.75} className="text-musgo-claro" aria-hidden="true" />
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
