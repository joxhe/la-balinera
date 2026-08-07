import Image from "next/image";
import { sectores, sectorWaLink } from "@/lib/site-data";
import { Reveal } from "./Reveal";

export function Sectores() {
  return (
    <section id="sectores" className="bg-brand-dark text-white">
      <div className="mx-auto max-w-6xl px-5 py-19">
        <Reveal>
          <span className="mb-3.5 block text-[13px] font-bold tracking-widest text-accent uppercase">
            Sectores
          </span>
          <h2 className="mb-3.5 text-[28px] leading-tight font-extrabold tracking-tight text-white sm:text-4xl">
            Nuestros clientes por sector
          </h2>
          <p className="mb-10.5 max-w-155 text-lg text-white/72">
            Talleres, fincas, plantas y técnicos en refacciones de toda la región. Dinos en
            qué trabajas y te ayudamos a encontrar la referencia exacta.
          </p>
        </Reveal>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4.5">
          {sectores.map((s, i) => (
            <Reveal
              key={s.slug}
              delay={i * 80}
              className="group flex flex-col overflow-hidden rounded-[14px] border border-white/13 bg-white/5 hover:border-accent hover:bg-white/9"
            >
              <div className="relative aspect-16/10 bg-brand-dark">
                <Image
                  src={s.image}
                  alt={s.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover opacity-92"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2.75 p-5.5 pb-6">
                <span className="text-[19px] font-extrabold tracking-tight text-white">
                  {s.name}
                </span>
                <span className="flex-1 text-[14.5px] leading-relaxed text-white/70">
                  {s.desc}
                </span>
                <a
                  href={sectorWaLink(s.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.75 text-[14.5px] font-bold text-accent group-hover:text-white"
                >
                  Cotizar →
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
