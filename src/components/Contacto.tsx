"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { WA_GENERAL, waLink } from "@/lib/site-data";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";
import { Reveal } from "./Reveal";
import { cls } from "./ui";

const campo =
  "block w-full rounded-md border border-borde-campo bg-white px-3.5 text-base font-medium text-carbon outline-none transition-colors focus:border-bosque";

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
    <section id="contacto" className="textura-placa text-marfil">
      <div className="container-site flex flex-wrap items-center gap-x-18 gap-y-7 py-14 sm:py-24">
        <Reveal className="min-w-0 flex-[1_1_460px]">
          <h2 className="mb-3 font-display text-[32px] leading-none font-bold tracking-[-0.02em] text-balance sm:mb-4.5 sm:text-[clamp(2.1rem,4vw,3.4rem)]">
            ¿Necesitas una referencia específica?
          </h2>
          <p className="mb-6 max-w-120 text-base leading-[1.65] text-texto-claro sm:mb-7.5 sm:text-lg">
            Mándanos el número de la pieza o una foto. Te confirmamos disponibilidad y precio el
            mismo día.
          </p>
          <a
            href={WA_GENERAL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${cls.btnBase} ${cls.btnMoss} min-h-14 w-full px-7 text-[17px] sm:w-auto`}
          >
            <WhatsAppIcon size={20} />
            Escribir por WhatsApp
          </a>
        </Reveal>

        <Reveal
          delay={120}
          className="w-full min-w-0 flex-[1_1_380px] rounded-lg bg-white p-5 text-carbon shadow-[0_24px_48px_rgba(0,0,0,.25)] sm:max-w-120 sm:p-7.5"
        >
          {sent ? (
            <div role="status" className="px-1 py-7 text-center">
              <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-bosque text-musgo-claro">
                <Check size={20} strokeWidth={3} aria-hidden="true" />
              </span>
              <span className="mb-1.5 block font-display text-[23px] font-bold text-bosque">
                ¡Solicitud enviada!
              </span>
              <span className="block text-[15px] text-grafito">
                Te respondemos por WhatsApp en el transcurso del día.
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col">
              <h3 className="mb-4 font-display text-[21px] font-bold text-bosque sm:mb-5 sm:text-[23px]">
                Pide tu cotización
              </h3>
              <label htmlFor="c-nombre" className="mb-1.5 text-sm font-semibold">
                Nombre
              </label>
              <input
                id="c-nombre"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`${campo} mb-3.5 min-h-12`}
              />
              <label htmlFor="c-wa" className="mb-1.5 text-sm font-semibold">
                WhatsApp
              </label>
              <input
                id="c-wa"
                type="tel"
                required
                autoComplete="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={`${campo} mb-3.5 min-h-12`}
              />
              <label htmlFor="c-ref" className="mb-1.5 text-sm font-semibold">
                Referencia o descripción de la pieza
              </label>
              <textarea
                id="c-ref"
                required
                rows={3}
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                className={`${campo} mb-4.5 resize-y py-3`}
              />
              <button
                type="submit"
                className={`${cls.btnBase} ${cls.btnDark} min-h-13 w-full cursor-pointer text-base`}
              >
                Enviar solicitud
              </button>
              <p className="mt-3 text-center text-[13px] text-grafito">
                Respondemos el mismo día hábil.
              </p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
