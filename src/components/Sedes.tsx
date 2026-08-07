"use client";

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

export function Sedes() {
  const { activeId, setActiveId } = useSede();
  const activa = sedes.find((s) => s.id === activeId) ?? sedes[0];

  return (
    <section id="sedes" className="bg-brand-dark">
      <div className="mx-auto max-w-6xl px-5 pt-19 pb-15">
        <Reveal className="mb-9 text-center">
          <h2 className="mb-2.5 text-[28px] leading-tight font-extrabold tracking-tight text-white sm:text-4xl">
            Nuestras sedes
          </h2>
          <p className="text-lg text-white/72">Dos puntos de atención en Sincelejo</p>
        </Reveal>

        <Reveal
          delay={100}
          className="flex flex-wrap gap-6 rounded-[20px] bg-white p-6 shadow-[0_24px_60px_rgba(0,0,0,.28)]"
        >
          <div className="flex min-w-72.5 flex-1 basis-105 flex-col gap-3">
            <iframe
              title="Mapa sede"
              src={mapEmbedSrc(activa.mapQuery)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="min-h-113 w-full flex-1 rounded-[13px] border-0 shadow-[0_6px_20px_rgba(17,24,39,.10)]"
            />
          </div>

          <div className="flex min-w-70 flex-1 basis-80 flex-col gap-3.5">
            {sedes.map((s) => {
              const active = s.id === activeId;
              return (
                <div
                  key={s.id}
                  onClick={() => setActiveId(s.id)}
                  className={`cursor-pointer rounded-[13px] border-[1.5px] p-5.5 hover:border-brand ${
                    active ? "border-brand bg-white" : "border-line-soft bg-surface"
                  }`}
                >
                  <div className="mb-3 flex items-center gap-2.5">
                    <span className="flex h-7.5 w-7.5 flex-none items-center justify-center rounded-full border-[2.5px] border-brand">
                      <span
                        className={`block h-2 w-2 rounded-full ${active ? "bg-brand" : "bg-transparent"}`}
                      />
                    </span>
                    <span className="flex-1 text-[17px] font-extrabold tracking-tight">
                      {s.name}
                    </span>
                    <span
                      className={`text-[12px] font-bold tracking-wide uppercase ${
                        active ? "text-brand" : "text-ink-faint"
                      }`}
                    >
                      {active ? "En el mapa" : "Ver en el mapa"}
                    </span>
                  </div>
                  <span className="block text-base font-semibold text-ink">{s.address}</span>
                  <span className="block text-[14.5px] text-ink-soft">{s.reference}</span>
                  <span className="mb-1.5 block text-[14.5px] text-ink-soft">{s.city}</span>
                  <span className="mb-4 block text-[13.5px] leading-relaxed text-ink-soft">
                    {HORARIO_SEMANA}
                    <br />
                    {HORARIO_SABADO}
                  </span>
                  <div className="flex flex-wrap gap-2.25">
                    <a
                      href={directionsLink(s.mapQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 basis-32.5 rounded-[9px] bg-brand px-3.5 py-2.75 text-center text-sm font-bold text-white hover:bg-brand-dark"
                    >
                      Cómo llegar
                    </a>
                    <a
                      href={sedeWaLink(s)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 basis-27.5 rounded-[9px] border-[1.5px] border-line px-3.5 py-2.75 text-center text-sm font-bold text-ink hover:border-brand hover:text-brand"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              );
            })}
            <div className="flex flex-wrap gap-x-4.5 gap-y-1.5 px-1 text-sm text-ink-soft">
              <span>Tel. {PHONE_DISPLAY}</span>
              <span>WhatsApp {WA_DISPLAY}</span>
            </div>
          </div>
        </Reveal>

        <p className="mt-8 text-center text-[15px] text-white/72">
          Distribución minorista y mayorista en Sucre, Córdoba, Bolívar y Magdalena.
        </p>
      </div>
    </section>
  );
}
