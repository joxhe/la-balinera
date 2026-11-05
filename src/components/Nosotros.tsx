"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "./Reveal";
import { Eyebrow, cls } from "./ui";

const NOSOTROS_VIDEO_SRC = "/videos/nosotros.mp4";

function NosotrosVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  // Algunos navegadores ignoran `muted` en el HTML inicial y bloquean el autoplay.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      return;
    }
    v.play().catch(() => {});
  }, []);

  return (
    <video
      ref={ref}
      src={NOSOTROS_VIDEO_SRC}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label="Recorrido por Almacén La Balinera"
      className="block aspect-video w-full rounded-lg bg-carbon object-cover"
    />
  );
}

export function Nosotros() {
  const [verMas, setVerMas] = useState(false);

  return (
    <section id="nosotros" className="bg-white">
      <div className="container-site pt-14 pb-12 sm:pt-25 sm:pb-22">
        <div className="flex flex-wrap items-center gap-7 sm:gap-14">
          <Reveal className="min-w-0 flex-[1_1_480px]">
            <NosotrosVideo />
          </Reveal>
          <Reveal delay={120} className="min-w-0 flex-[1_1_440px]">
            <Eyebrow className="mb-4">Nosotros</Eyebrow>
            <h2 className={`${cls.h2} mb-5 text-bosque`}>Líderes en rodamiento en la región</h2>
            <p className="mb-3.5 text-base leading-[1.65] text-grafito sm:text-lg">
              Somos una empresa con más de 40 años de trayectoria en la comercialización de todo
              tipo de rodamiento; pioneros y líderes en el sector industrial, agrícola, automotriz y
              de motocicletas.
            </p>
            <p id="nosotros-mas" hidden={!verMas} className="mb-3.5 text-base leading-[1.7] text-grafito">
              Nos caracterizamos por nuestro compromiso con todos nuestros clientes y calidad en
              nuestros productos. Distribuimos al detal y al por mayor en Sucre, Córdoba, Bolívar y
              Magdalena, con dos puntos de atención en Sincelejo y asesoría técnica en mostrador.
            </p>
            <button
              type="button"
              aria-expanded={verMas}
              aria-controls="nosotros-mas"
              onClick={() => setVerMas((v) => !v)}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-[15px] font-bold text-musgo hover:text-bosque hover:underline hover:underline-offset-4"
            >
              {verMas ? "Ver menos" : "Ver más"}
              <ChevronDown
                size={16}
                aria-hidden="true"
                className={`transition-transform duration-200 ${verMas ? "rotate-180" : ""}`}
              />
            </button>
          </Reveal>
        </div>

        <Reveal delay={160} className="mt-8 grid grid-cols-1 gap-3 sm:mt-14 sm:gap-5 md:grid-cols-2">
          <div className="rounded-lg border border-borde bg-marfil px-5 py-5 sm:px-7 sm:pt-7 sm:pb-7.5">
            <h3 className="mb-3 text-[13px] font-semibold tracking-[0.16em] text-musgo uppercase">
              Misión
            </h3>
            <p className="text-[14.5px] leading-[1.7] text-carbon sm:text-base">
              Proveer soluciones confiables y eficientes en todo tipo de rodamiento, retenedores,
              carbones, crucetas, lubricantes, bocines y o-ring para los sectores industrial,
              agrícola, automotriz y de motocicletas, con disponibilidad, alta calidad y un servicio
              al cliente excepcional.
            </p>
          </div>
          <div className="rounded-lg border border-borde bg-marfil px-5 py-5 sm:px-7 sm:pt-7 sm:pb-7.5">
            <h3 className="mb-3 text-[13px] font-semibold tracking-[0.16em] text-musgo uppercase">
              Visión
            </h3>
            <p className="text-[14.5px] leading-[1.7] text-carbon sm:text-base">
              Seguir siendo líderes en la distribución de rodamiento a nivel industrial, agrícola y
              automotriz, reconocidos por nuestros valores, innovación y mejoramiento continuo en
              Sucre, Córdoba, Bolívar y Magdalena.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
