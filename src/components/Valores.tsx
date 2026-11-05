import { valores } from "@/lib/site-data";
import { BearingIcon } from "./icons/BearingIcon";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./ui";

export function Valores() {
  return (
    <section aria-labelledby="valores-t" className="bg-bosque text-marfil">
      <div className="container-site py-11 sm:pt-16 sm:pb-17">
        <Reveal>
          <Eyebrow as="h2" id="valores-t" tone="dark" className="mb-6 sm:mb-9">
            Valores empresariales
          </Eyebrow>
        </Reveal>
        <ul className="grid grid-cols-1 gap-4.5 sm:grid-cols-[repeat(auto-fit,minmax(200px,1fr))] sm:gap-x-8 sm:gap-y-7">
          {valores.map((v, i) => (
            <li key={v.name}>
              <Reveal delay={i * 70} className="flex items-start gap-3.5 sm:flex-col">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-musgo-claro/50 text-musgo-claro sm:h-12 sm:w-12">
                  <BearingIcon size={22} />
                </span>
                <span className="block">
                  <span className="mb-1 block font-display text-[19px] leading-[1.15] font-semibold text-marfil sm:mb-2 sm:text-[21px]">
                    {v.name}
                  </span>
                  <span className="block text-sm leading-[1.6] text-texto-claro sm:text-[14.5px]">
                    {v.desc}
                  </span>
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
