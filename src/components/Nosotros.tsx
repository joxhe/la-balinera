"use client";

import { useState } from "react";
import { valores } from "@/lib/site-data";
import { Reveal } from "./Reveal";
import { BearingIcon } from "./icons/BearingIcon";

const NOSOTROS_VIDEO_SRC: string | null = "/videos/nosotros.mp4";

function NosotrosVideo() {
  if (!NOSOTROS_VIDEO_SRC) {
    return (
      <div className="placeholder-grid relative flex aspect-video items-end rounded-2xl border border-line p-4">
        <span className="rounded-md border border-line bg-white px-2.5 py-1.5 font-mono text-xs text-ink-soft">
          video · recorrido del almacén (pendiente)
        </span>
      </div>
    );
  }

  return (
    <video
      src={NOSOTROS_VIDEO_SRC}
      autoPlay
      muted
      loop
      playsInline
      className="aspect-video w-full rounded-2xl border border-line bg-ink object-cover"
    />
  );
}

export function Nosotros() {
  const [verMas, setVerMas] = useState(false);

  return (
    <section id="nosotros" className="bg-white">
      <div className="mx-auto max-w-6xl px-5 pt-20">
        <div className="flex flex-wrap items-center gap-12">
          <Reveal className="min-w-72.5 flex-1 basis-85">
            <NosotrosVideo />
          </Reveal>
          <Reveal delay={120} className="min-w-75 flex-1 basis-85">
            <span className="mb-3.5 block text-[13px] font-bold tracking-widest text-brand uppercase">
              Nosotros
            </span>
            <h2 className="mb-4.5 text-[28px] leading-tight font-extrabold tracking-tight text-ink sm:text-[38px]">
              Líderes en rodamiento en la región
            </h2>
            <p className="mb-3.5 text-lg leading-relaxed text-ink-soft text-pretty">
              Somos una empresa con más de 40 años de trayectoria en la comercialización
              de todo tipo de rodamiento; pioneros y líderes en el sector industrial,
              agrícola, automotriz y de motocicletas.
            </p>
            {verMas && (
              <p className="mb-3.5 text-base leading-relaxed text-ink-soft">
                Nos caracterizamos por nuestro compromiso con todos nuestros clientes y
                calidad en nuestros productos. Distribuimos al detal y al por mayor en
                Sucre, Córdoba, Bolívar y Magdalena, con dos puntos de atención en
                Sincelejo y asesoría técnica en mostrador.
              </p>
            )}
            <button
              type="button"
              onClick={() => setVerMas((v) => !v)}
              className="text-[15px] font-bold text-brand hover:text-accent"
            >
              {verMas ? "Ver menos" : "Ver más"}
            </button>
          </Reveal>
        </div>

        <Reveal delay={160} className="mt-11 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
          <div className="rounded-xl border border-line-soft bg-surface p-5.5">
            <span className="mb-2.25 block text-[12.5px] font-bold tracking-widest text-brand uppercase">
              Misión
            </span>
            <span className="block text-[15px] leading-relaxed text-ink-soft">
              Proveer soluciones confiables y eficientes en todo tipo de rodamiento,
              retenedores, carbones, crucetas, lubricantes, bocines y o-ring para los
              sectores industrial, agrícola, automotriz y de motocicletas, con
              disponibilidad, alta calidad y un servicio al cliente excepcional.
            </span>
          </div>
          <div className="rounded-xl border border-line-soft bg-surface p-5.5">
            <span className="mb-2.25 block text-[12.5px] font-bold tracking-widest text-brand uppercase">
              Visión
            </span>
            <span className="block text-[15px] leading-relaxed text-ink-soft">
              Seguir siendo líderes en la distribución de rodamiento a nivel
              industrial, agrícola y automotriz, reconocidos por nuestros valores,
              innovación y mejoramiento continuo en Sucre, Córdoba, Bolívar y
              Magdalena.
            </span>
          </div>
        </Reveal>
      </div>

      <Reveal delay={80} className="mt-11 border-t border-line-soft bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-9">
          <span className="mb-5 block text-[12.5px] font-bold tracking-widest text-brand uppercase">
            Valores empresariales
          </span>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-x-6 gap-y-5">
            {valores.map((v) => (
              <div key={v.name} className="flex items-start gap-3">
                <span className="flex h-9.5 w-9.5 flex-none items-center justify-center rounded-full border border-line bg-white text-brand">
                  <BearingIcon size={19} />
                </span>
                <span className="block pt-0.5">
                  <span className="block text-[14.5px] font-extrabold tracking-tight text-ink">
                    {v.name}
                  </span>
                  <span className="block text-[12.5px] leading-relaxed text-ink-soft">
                    {v.desc}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
