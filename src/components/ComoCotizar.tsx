import { PHONE_DISPLAY, PHONE_TEL, WA_GENERAL, pasos } from "@/lib/site-data";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";
import { Reveal } from "./Reveal";
import { cls } from "./ui";

export function ComoCotizar() {
  return (
    <section id="cotizar" className="border-y border-borde bg-marfil">
      <div className="container-site py-14 sm:py-23">
        <Reveal>
          <h2 className={`${cls.h2} mb-6 text-bosque sm:mb-10`}>Cómo cotizar en 3 pasos</h2>
        </Reveal>
        <ol className="grid grid-cols-1 gap-3 sm:gap-5 md:grid-cols-3">
          {pasos.map((p, i) => (
            <li key={p.n} className="flex">
              <Reveal
                delay={i * 100}
                className="flex w-full gap-4 rounded-lg border border-borde bg-white p-5 sm:block sm:px-7 sm:pt-7.5 sm:pb-8"
              >
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 flex-none items-center justify-center rounded-md bg-bosque font-display text-lg font-bold text-musgo-claro sm:mb-5.5 sm:h-11 sm:w-11 sm:text-xl"
                >
                  {p.n}
                </span>
                <span className="block">
                  <span className="mb-1.5 block font-display text-[19px] leading-[1.2] font-semibold text-bosque sm:mb-2.5 sm:text-[22px]">
                    <span className="sr-only">Paso {p.n}: </span>
                    {p.title}
                  </span>
                  <span className="block text-[14.5px] leading-[1.6] text-grafito sm:text-[15px] sm:leading-[1.65]">
                    {p.desc}
                  </span>
                </span>
              </Reveal>
            </li>
          ))}
        </ol>
        <Reveal delay={150} className="mt-6 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center sm:gap-5">
          <a
            href={WA_GENERAL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${cls.btnBase} ${cls.btnDark} min-h-13.5 px-6.5 text-base`}
          >
            <WhatsAppIcon size={20} />
            Cotizar por WhatsApp
          </a>
          <span className="text-center text-[15px] text-grafito sm:text-left">
            o llámanos al{" "}
            <a href={`tel:${PHONE_TEL}`} className="font-semibold text-musgo hover:text-bosque">
              {PHONE_DISPLAY}
            </a>
          </span>
        </Reveal>
      </div>
    </section>
  );
}
