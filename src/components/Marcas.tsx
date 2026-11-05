import Image from "next/image";
import { marcas } from "@/lib/site-data";
import { Reveal } from "./Reveal";

export function Marcas() {
  return (
    <section aria-labelledby="marcas-t" className="border-b border-borde bg-white">
      <div className="container-site flex flex-wrap items-center gap-x-14 gap-y-8 py-14 sm:py-16">
        <Reveal className="max-w-80 flex-[1_1_260px]">
          <p className="mb-3 text-[13px] font-semibold tracking-[0.16em] text-musgo uppercase">
            Respaldo
          </p>
          <h2
            id="marcas-t"
            className="font-display text-[26px] leading-[1.1] font-bold tracking-[-0.01em] text-bosque sm:text-[28px]"
          >
            Distribuimos las mejores marcas del mundo
          </h2>
        </Reveal>
        <Reveal
          delay={100}
          className="grid min-w-0 flex-[999_1_560px] grid-cols-3 gap-2 sm:grid-cols-[repeat(auto-fit,minmax(132px,1fr))] sm:gap-3"
        >
          {marcas.map((m) => {
            // Los logos casi cuadrados se ven pequeños a la misma altura: se les da más alto.
            const compacto = m.width / m.height < 2.2;
            return (
              <div
                key={m.name}
                title={m.name}
                className="group flex h-16 items-center justify-center rounded-md border border-borde bg-white px-3 py-2 sm:h-20 sm:px-4.5 sm:py-3"
              >
                <Image
                  src={m.src}
                  alt={m.name}
                  width={m.width}
                  height={m.height}
                  sizes="140px"
                  className={`h-auto w-auto max-w-full object-contain opacity-75 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0 ${
                    compacto ? "max-h-10 sm:max-h-13" : "max-h-7.5 sm:max-h-10"
                  }`}
                />
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
