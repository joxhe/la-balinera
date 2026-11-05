"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { destacados, waLink } from "@/lib/site-data";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";
import { Reveal } from "./Reveal";
import { cls } from "./ui";

const AUTOPLAY_MS = 5000;
const total = destacados.length;

function prefiereMenosMovimiento() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function DestacadosCarousel() {
  const [index, setIndex] = useState(0);
  // `listo` activa las animaciones de entrada de la primera diapositiva después del montaje.
  const [listo, setListo] = useState(false);
  const [pausado, setPausado] = useState(false);
  const [autoplay, setAutoplay] = useState(false);

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const deadline = useRef(0);
  const restante = useRef(AUTOPLAY_MS);
  const enPausa = useRef(false);

  const detener = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };

  // Programa el avance automático. El tiempo restante se guarda para poder pausar
  // (cursor o foco sobre la diapositiva) sin que la barra de progreso se desincronice.
  const programar = useCallback(function programarAvance(ms: number) {
    detener();
    restante.current = ms;
    if (prefiereMenosMovimiento()) return;
    deadline.current = Date.now() + ms;
    timer.current = setTimeout(() => {
      timer.current = null;
      setIndex((i) => (i + 1) % total);
      programarAvance(AUTOPLAY_MS);
    }, ms);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      setListo(true);
      setAutoplay(!prefiereMenosMovimiento());
    }, 80);
    programar(AUTOPLAY_MS);
    return () => {
      clearTimeout(t);
      detener();
    };
  }, [programar]);

  const pausar = () => {
    if (enPausa.current) return;
    enPausa.current = true;
    if (timer.current) {
      detener();
      restante.current = Math.max(0, deadline.current - Date.now());
    }
    setPausado(true);
  };

  const reanudar = () => {
    if (!enPausa.current) return;
    enPausa.current = false;
    setPausado(false);
    programar(restante.current > 0 ? restante.current : AUTOPLAY_MS);
  };

  const irA = (i: number) => {
    setIndex(((i % total) + total) % total);
    if (enPausa.current) restante.current = AUTOPLAY_MS;
    else programar(AUTOPLAY_MS);
  };

  return (
    <section aria-labelledby="dest-t" aria-roledescription="carrusel" className="bg-white">
      <Reveal className="container-site pt-16 pb-14 sm:pt-24 sm:pb-22">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 sm:mb-7 sm:items-end">
          <h2 id="dest-t" className={`${cls.h2} text-bosque`}>
            Productos destacados
          </h2>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Anterior"
              onClick={() => irA(index - 1)}
              className="flex h-11 w-11 items-center justify-center rounded-md border border-plata bg-white text-bosque transition-colors hover:border-bosque hover:bg-bosque hover:text-marfil sm:h-12 sm:w-12"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Siguiente"
              onClick={() => irA(index + 1)}
              className="flex h-11 w-11 items-center justify-center rounded-md border border-plata bg-white text-bosque transition-colors hover:border-bosque hover:bg-bosque hover:text-marfil sm:h-12 sm:w-12"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div
          onMouseEnter={pausar}
          onMouseLeave={reanudar}
          onFocus={pausar}
          onBlur={reanudar}
          className="overflow-hidden rounded-lg border border-borde"
        >
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(.65,0,.35,1)]"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {destacados.map((d, i) => {
              const activo = i === index;
              return (
                <div
                  key={d.slug}
                  role="group"
                  aria-roledescription="diapositiva"
                  aria-label={`${i + 1} de ${total}`}
                  aria-hidden={!activo}
                  inert={!activo}
                  className={`slide flex w-full min-w-0 flex-none flex-wrap bg-marfil ${
                    listo && activo ? "is-active" : ""
                  }`}
                >
                  <div className="relative min-h-65 min-w-0 flex-[1_1_380px] overflow-hidden bg-papel sm:min-h-105">
                    <Image
                      src={d.image}
                      alt={d.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 620px"
                      className="slide-img object-cover"
                    />
                  </div>
                  <div className="flex min-w-0 flex-[1_1_380px] flex-col items-start justify-center gap-4 px-5 py-7 sm:px-[clamp(24px,4vw,64px)] sm:py-12">
                    <span className="slide-t slide-t1 text-[13px] font-semibold tracking-[0.16em] text-musgo uppercase">
                      {d.tipo}
                    </span>
                    <h3 className="slide-t slide-t2 font-display text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.05] font-bold tracking-[-0.02em] text-balance text-bosque">
                      {d.name}
                    </h3>
                    <p className="slide-t slide-t3 max-w-110 text-base leading-[1.65] text-grafito">
                      Disponibilidad inmediata en mostrador y medidas en milímetros y pulgadas.
                    </p>
                    <a
                      href={waLink(`Hola, necesito cotizar: ${d.name}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`slide-t slide-t4 ${cls.btnBase} ${cls.btnDark} mt-2 min-h-12.5 px-5.5 text-[15px]`}
                    >
                      <WhatsAppIcon size={18} />
                      Cotizar por WhatsApp
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className={`mt-3 flex justify-center sm:mt-4.5 ${autoplay ? "dots-auto" : "dots-static"}`}>
          {destacados.map((d, i) => {
            const activo = i === index;
            return (
              <button
                key={d.slug}
                type="button"
                aria-label={`Ir a slide ${i + 1}`}
                aria-current={activo ? "true" : undefined}
                onClick={() => irA(i)}
                className={`dot flex h-11 min-w-13 items-center justify-center px-1 ${activo ? "is-active" : ""}`}
              >
                <span className="dot-track relative block h-1.25 overflow-hidden rounded-full">
                  <span
                    className="dot-fill absolute top-0 bottom-0 left-0 rounded-full bg-bosque"
                    style={{ animationPlayState: pausado ? "paused" : "running" }}
                  />
                </span>
              </button>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
