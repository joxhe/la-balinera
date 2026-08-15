"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { destacados, waLink } from "@/lib/site-data";
import { Reveal } from "./Reveal";

const AUTOPLAY_MS = 5000;

export function DestacadosCarousel() {
  const [index, setIndex] = useState(0);
  const total = destacados.length;
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const restartAutoplay = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, AUTOPLAY_MS);
  };

  useEffect(() => {
    restartAutoplay();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goTo = (i: number) => {
    setIndex(((i % total) + total) % total);
    restartAutoplay();
  };

  return (
    <section className="bg-white">
      <Reveal className="mx-auto max-w-6xl px-5 py-16 pb-14">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl leading-tight font-extrabold tracking-tight text-ink sm:text-[32px]">
            Productos destacados
          </h2>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Anterior"
              onClick={() => goTo(index - 1)}
              className="flex h-10.5 w-10.5 items-center justify-center rounded-[10px] border-[1.5px] border-line bg-white text-ink hover:border-brand hover:text-brand"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Siguiente"
              onClick={() => goTo(index + 1)}
              className="flex h-10.5 w-10.5 items-center justify-center rounded-[10px] border-[1.5px] border-line bg-white text-ink hover:border-brand hover:text-brand"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-line-soft">
          <div
            className="flex transition-transform duration-450 ease-in-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {destacados.map((d, i) => (
              <div key={d.slug} className="flex w-full flex-none flex-wrap bg-surface">
                <div className="relative aspect-6/5 flex-1 basis-75 border-r border-line-soft bg-surface">
                  <Image
                    src={d.image}
                    alt={d.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                    priority={i === 0}
                  />
                </div>
                <div className="flex flex-1 basis-80 flex-col justify-center gap-3.5 px-8 py-9">
                  <span className="text-[12.5px] font-bold tracking-widest text-brand uppercase">
                    {d.tipo}
                  </span>
                  <span className="text-2xl leading-tight font-extrabold tracking-tight text-ink text-balance sm:text-[30px]">
                    {d.name}
                  </span>
                  <span className="text-[15.5px] leading-relaxed text-ink-soft">
                    Disponibilidad inmediata en mostrador y medidas en milímetros y pulgadas.
                  </span>
                  <a
                    href={waLink(`Hola, necesito cotizar: ${d.name}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 self-start rounded-[10px] bg-brand px-5.5 py-3.5 text-[15px] font-bold text-white hover:bg-brand-dark"
                  >
                    Cotizar por WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4.5 flex justify-center">
          {destacados.map((d, i) => (
            <button
              key={d.slug}
              type="button"
              aria-label={`Ir a slide ${i + 1}`}
              onClick={() => goTo(i)}
              className="flex h-8 w-9 items-center justify-center"
            >
              <span className={`h-1.25 w-7 rounded-full ${i === index ? "bg-brand" : "bg-line"}`} />
            </button>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
