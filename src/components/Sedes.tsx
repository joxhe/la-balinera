"use client";

import { Navigation } from "lucide-react";
import {
  HORARIO_SABADO,
  HORARIO_SEMANA,
  PHONE_DISPLAY,
  WA_DISPLAY,
  directionsLink,
  mapEmbedSrc,
  sedeWaLink,
  sedes,
} from "@/lib/site-data";
import { useSede } from "@/lib/sede-context";
import { Reveal } from "./Reveal";
import { cls } from "./ui";

export function Sedes() {
  const { activeId, setActiveId } = useSede();
  const activa = sedes.find((s) => s.id === activeId) ?? sedes[0];

  return (
    <section id="sedes" className="bg-white">
      <div className="container-site pt-14 pb-12 sm:pt-24 sm:pb-22">
        <Reveal className="mb-6 text-center sm:mb-10">
          <h2 className={`${cls.h2} mb-3 text-bosque`}>Nuestras sedes</h2>
          <p className="text-base text-grafito sm:text-lg">Dos puntos de atención en Sincelejo</p>
        </Reveal>

        <Reveal
          delay={100}
          className="flex flex-wrap gap-3 rounded-xl border border-borde bg-marfil p-3 sm:gap-6 sm:p-6"
        >
          <div className="placeholder-grid relative min-h-55 min-w-0 flex-[999_1_480px] overflow-hidden rounded-lg border border-[#DAD6CB] sm:min-h-115">
            <iframe
              key={activa.id}
              title={`Mapa de la ${activa.name} de Almacén La Balinera`}
              src={mapEmbedSrc(activa.mapQuery)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>

          <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-3 sm:gap-3.5">
            {sedes.map((s) => {
              const activo = s.id === activeId;
              return (
                <article
                  key={s.id}
                  className={`rounded-lg bg-white px-4 py-4.5 sm:px-5.5 sm:pt-5.5 sm:pb-5 ${
                    activo ? "border-[1.5px] border-bosque" : "border border-borde"
                  }`}
                >
                  <button
                    type="button"
                    aria-pressed={activo}
                    onClick={() => setActiveId(s.id)}
                    className="group mb-2 flex min-h-11 w-full cursor-pointer items-center gap-3 text-left"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-6.5 w-6.5 flex-none items-center justify-center rounded-full border-2 border-bosque"
                    >
                      <span
                        className={`block h-2.5 w-2.5 rounded-full transition-colors ${
                          activo ? "bg-bosque" : "bg-transparent"
                        }`}
                      />
                    </span>
                    <span className="flex-1 font-display text-xl font-bold text-bosque transition-colors group-hover:text-musgo sm:text-[21px]">
                      {s.name}
                    </span>
                    <span
                      className={`text-xs font-semibold tracking-[0.08em] uppercase ${
                        activo ? "text-musgo" : "text-gris"
                      }`}
                    >
                      {activo ? "En el mapa" : "Ver en el mapa"}
                    </span>
                  </button>
                  <p className="text-[15.5px] font-semibold text-carbon sm:text-base">{s.address}</p>
                  <p className="mt-0.5 text-sm text-grafito sm:text-[14.5px]">{s.reference}</p>
                  <p className="mt-0.5 mb-3 text-sm text-grafito sm:text-[14.5px]">{s.city}</p>
                  <p className="mb-4 text-[13.5px] leading-[1.6] text-grafito">
                    {HORARIO_SEMANA}
                    <br />
                    {HORARIO_SABADO}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={directionsLink(s.mapQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${cls.btnBase} ${cls.btnDark} min-h-11 flex-[1_1_130px] px-4 text-sm`}
                    >
                      <Navigation size={15} aria-hidden="true" />
                      Cómo llegar
                    </a>
                    <a
                      href={sedeWaLink(s)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${cls.btnBase} min-h-11 flex-[1_1_110px] border border-plata bg-white px-4 text-sm text-bosque hover:border-bosque`}
                    >
                      WhatsApp
                    </a>
                  </div>
                </article>
              );
            })}
            <div className="flex flex-wrap gap-x-4.5 gap-y-1.5 px-1 text-sm text-grafito">
              <span>Tel. {PHONE_DISPLAY}</span>
              <span>WhatsApp {WA_DISPLAY}</span>
            </div>
          </div>
        </Reveal>

        <p className="mt-5 text-center text-sm leading-normal text-grafito sm:mt-7 sm:text-[15px]">
          Distribución minorista y mayorista en Sucre, Córdoba, Bolívar y Magdalena.
        </p>
      </div>
    </section>
  );
}
