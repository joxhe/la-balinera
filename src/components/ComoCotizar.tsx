import { pasos } from "@/lib/site-data";
import { Reveal } from "./Reveal";

export function ComoCotizar() {
  return (
    <section className="border-y border-line-soft bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-17.5">
        <Reveal>
          <h2 className="mb-10 text-[26px] leading-tight font-extrabold tracking-tight text-ink sm:text-4xl">
            Cómo cotizar en 3 pasos
          </h2>
        </Reveal>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4.5">
          {pasos.map((p, i) => (
            <Reveal
              key={p.n}
              delay={i * 100}
              className="rounded-[13px] border border-line-soft bg-white p-6.5"
            >
              <span className="mb-4 flex h-8.5 w-8.5 items-center justify-center rounded-[9px] bg-brand text-[15px] font-extrabold text-white">
                {p.n}
              </span>
              <span className="mb-1.75 block text-[17px] font-extrabold tracking-tight">
                {p.title}
              </span>
              <span className="block text-[15px] leading-relaxed text-ink-soft">
                {p.desc}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
