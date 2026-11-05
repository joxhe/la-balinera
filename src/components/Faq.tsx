"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/site-data";
import { Reveal } from "./Reveal";
import { cls } from "./ui";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="preguntas" className="border-t border-borde bg-marfil">
      <div className="container-site py-14 sm:py-24">
        <div className="mx-auto max-w-190">
        <Reveal>
          <h2 className={`${cls.h2} mb-6 text-center text-bosque sm:mb-9`}>Preguntas frecuentes</h2>
        </Reveal>
        <div className="flex flex-col gap-2 sm:gap-2.5">
          {faqs.map((f, i) => {
            const open = openIndex === i;
            const id = `faq-${i}`;
            return (
              <Reveal
                key={f.q}
                delay={i * 50}
                className="overflow-hidden rounded-lg border border-borde bg-white"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={id}
                    onClick={() => setOpenIndex(open ? null : i)}
                    className="group flex min-h-11 w-full cursor-pointer items-center justify-between gap-4 px-4 py-4 text-left font-display text-[17px] leading-[1.3] font-semibold text-bosque transition-colors hover:text-musgo sm:gap-5 sm:px-5.5 sm:py-5 sm:text-[19px]"
                  >
                    <span className="flex-1">{f.q}</span>
                    <span
                      aria-hidden="true"
                      className={`flex h-7.5 w-7.5 flex-none items-center justify-center rounded-full border border-plata text-bosque transition-transform duration-200 sm:h-8.5 sm:w-8.5 ${
                        open ? "rotate-45" : ""
                      }`}
                    >
                      <Plus size={16} />
                    </span>
                  </button>
                </h3>
                <div
                  id={id}
                  role="region"
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden" inert={!open}>
                    <p className="px-4 pb-4 text-[15px] leading-[1.7] text-pretty text-grafito sm:px-5.5 sm:pb-5.5 sm:text-base">
                      {f.a}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
        </div>
      </div>
    </section>
  );
}
