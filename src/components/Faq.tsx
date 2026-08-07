"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { faqs } from "@/lib/site-data";
import { Reveal } from "./Reveal";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-3xl px-5 py-19.5">
        <Reveal>
          <h2 className="mb-8 text-center text-[26px] leading-tight font-extrabold tracking-tight text-ink sm:text-4xl">
            Preguntas frecuentes
          </h2>
        </Reveal>
        <div className="flex flex-col gap-2.5">
          {faqs.map((f, i) => {
            const open = openIndex === i;
            return (
              <Reveal key={f.q} delay={i * 50} className="overflow-hidden rounded-xl border border-line-soft bg-white">
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5.5 py-5 text-left text-[16.5px] font-bold tracking-tight text-ink hover:text-brand"
                >
                  <span className="flex-1">{f.q}</span>
                  <span className="flex-none text-brand">
                    {open ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                {open && (
                  <p className="px-5.5 pb-5.5 text-base leading-relaxed text-ink-soft text-pretty">
                    {f.a}
                  </p>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
