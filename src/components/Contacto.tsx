"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { WA_GENERAL, waLink } from "@/lib/site-data";
import { Reveal } from "./Reveal";

export function Contacto() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [reference, setReference] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const message = `Hola, soy ${name} (WhatsApp ${phone}). Quiero cotizar: ${reference}`;
    window.open(waLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <section id="contacto" className="bg-brand-dark">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-11 px-5 py-18.5">
        <Reveal className="min-w-72.5 flex-1 basis-100">
          <h2 className="mb-3.5 text-[28px] leading-tight font-extrabold tracking-tight text-white sm:text-4xl">
            ¿Necesitas una referencia específica?
          </h2>
          <p className="mb-7 max-w-120 text-lg leading-relaxed text-white/72">
            Mándanos el número de la pieza o una foto. Te confirmamos disponibilidad y
            precio el mismo día.
          </p>
          <a
            href={WA_GENERAL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-xl bg-accent px-7.5 py-4.25 text-[17px] font-extrabold text-brand-dark hover:bg-white"
          >
            Escribir por WhatsApp
          </a>
        </Reveal>

        <Reveal delay={120} className="min-w-72.5 flex-1 basis-90 rounded-2xl bg-white p-7">
          {sent ? (
            <div className="px-1 py-6.5 text-center">
              <span className="mb-3.5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand">
                <Check size={18} className="text-white" strokeWidth={3} />
              </span>
              <span className="mb-1.5 block text-[19px] font-extrabold tracking-tight">
                ¡Solicitud enviada!
              </span>
              <span className="block text-[15px] text-ink-soft">
                Te respondemos por WhatsApp en el transcurso del día.
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3.25">
              <span className="text-[17px] font-extrabold tracking-tight">
                Pide tu cotización
              </span>
              <input
                type="text"
                required
                placeholder="Nombre"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-[10px] border border-line bg-surface-alt px-3.5 py-3.25 text-base text-ink focus:border-brand focus:bg-white focus:outline-none"
              />
              <input
                type="tel"
                required
                placeholder="WhatsApp"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="rounded-[10px] border border-line bg-surface-alt px-3.5 py-3.25 text-base text-ink focus:border-brand focus:bg-white focus:outline-none"
              />
              <textarea
                required
                rows={3}
                placeholder="Referencia o descripción de la pieza"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                className="resize-y rounded-[10px] border border-line bg-surface-alt px-3.5 py-3.25 text-base text-ink focus:border-brand focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-[10px] bg-brand py-3.75 text-base font-extrabold text-white hover:bg-brand-dark"
              >
                Enviar solicitud
              </button>
              <span className="text-center text-[12.5px] text-ink-faint">
                Respondemos el mismo día hábil.
              </span>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
