import Image from "next/image";
import { marcas } from "@/lib/site-data";
import { Reveal } from "./Reveal";

export function Marcas() {
  return (
    <section className="border-t border-line-soft bg-white">
      <Reveal className="mx-auto flex max-w-6xl flex-col items-center px-5 py-11 text-center">
        <span className="mb-7 text-[13.5px] font-bold tracking-widest text-ink-soft uppercase">
          Marcas que distribuimos
        </span>
        <div className="flex flex-wrap items-center justify-center gap-x-9 gap-y-6">
          {marcas.map((m) =>
            m.src ? (
              <div
                key={m.name}
                style={m.boxWidth ? { width: m.boxWidth } : undefined}
                className={`relative flex w-20 flex-none items-center justify-center ${
                  m.cropTop ? "h-7 overflow-hidden" : "h-10"
                }`}
                title={m.name}
              >
                <Image
                  src={m.src}
                  alt={m.name}
                  width={m.width}
                  height={m.height}
                  style={m.boxWidth ? { maxWidth: m.boxWidth } : undefined}
                  className={
                    m.cropTop
                      ? "absolute top-0 left-1/2 h-auto w-24 max-w-none -translate-x-1/2 object-cover object-top"
                      : "h-auto max-h-10 w-auto max-w-20 object-contain"
                  }
                />
              </div>
            ) : (
              <span
                key={m.name}
                className="flex-none text-lg font-extrabold tracking-tight text-ink-faint transition hover:text-ink-soft"
              >
                {m.name}
              </span>
            )
          )}
        </div>
      </Reveal>
    </section>
  );
}
