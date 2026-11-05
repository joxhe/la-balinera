import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { sectores, sectorWaLink } from "@/lib/site-data";
import { Reveal } from "./Reveal";
import { Eyebrow, cls } from "./ui";

export function Sectores() {
  return (
    <section id="sectores" className="bg-bosque text-marfil">
      <div className="container-site py-14 sm:py-25">
        <Reveal className="mb-7 max-w-170 sm:mb-11">
          <Eyebrow tone="dark" className="mb-4">
            Sectores
          </Eyebrow>
          <h2 className={`${cls.h2} mb-4 text-marfil`}>Nuestros clientes por sector</h2>
          <p className={`${cls.lead} text-texto-claro`}>
            Talleres, fincas, plantas y técnicos en refacciones de toda la región. Dinos en qué
            trabajas y te ayudamos a encontrar la referencia exacta.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {sectores.map((s, i) => (
            <Reveal
              key={s.slug}
              delay={i * 80}
              className="group flex overflow-hidden rounded-lg border border-marfil/14 bg-marfil/5 transition-colors hover:border-musgo-claro sm:flex-col"
            >
              <div className="relative w-28 flex-none overflow-hidden bg-bosque-profundo sm:aspect-16/10 sm:w-full">
                <Image
                  src={s.image}
                  alt={s.name}
                  fill
                  sizes="(max-width: 640px) 112px, (max-width: 1024px) 50vw, 300px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1 px-3.5 pt-3.5 pb-2.5 sm:gap-2.5 sm:p-5.5 sm:pb-6">
                <h3 className="font-display text-xl leading-[1.1] font-bold text-marfil sm:text-[23px]">
                  {s.name}
                </h3>
                <p className="flex-1 text-[13.5px] leading-normal text-texto-claro sm:text-[15px] sm:leading-[1.6]">
                  {s.desc}
                </p>
                <a
                  href={sectorWaLink(s.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Cotizar para el sector ${s.name.toLowerCase()}`}
                  className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-musgo-claro hover:text-marfil hover:underline hover:underline-offset-4"
                >
                  Cotizar
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
