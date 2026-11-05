"use client";

import { Navigation, Phone } from "lucide-react";
import { PHONE_TEL, WA_GENERAL, directionsLink, sedes } from "@/lib/site-data";
import { useSede } from "@/lib/sede-context";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";

const barItem =
  "flex min-h-14 flex-col items-center justify-center gap-1 py-2.5 text-xs font-semibold text-grafito";

export function FloatingActions() {
  const { activeId } = useSede();
  const activa = sedes.find((s) => s.id === activeId) ?? sedes[0];

  return (
    <>
      <a
        href={WA_GENERAL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp"
        className="animate-pulse-ring fixed right-5 bottom-22 z-70 flex h-15 w-15 items-center justify-center rounded-full bg-bosque text-marfil shadow-[0_12px_28px_rgba(14,39,14,.35)] transition-colors hover:bg-bosque-hover md:right-6 md:bottom-6"
      >
        <WhatsAppIcon size={28} />
      </a>

      <nav
        aria-label="Acciones rápidas"
        className="fixed inset-x-0 bottom-0 z-70 grid grid-cols-3 border-t border-borde bg-white shadow-[0_-8px_24px_rgba(14,39,14,.08)] md:hidden"
      >
        <a href={`tel:${PHONE_TEL}`} className={`${barItem} border-r border-borde`}>
          <Phone size={19} className="text-bosque" aria-hidden="true" />
          Llamar
        </a>
        <a
          href={WA_GENERAL}
          target="_blank"
          rel="noopener noreferrer"
          className={`${barItem} border-r border-borde`}
        >
          <WhatsAppIcon size={19} className="text-bosque" />
          WhatsApp
        </a>
        <a
          href={directionsLink(activa.mapQuery)}
          target="_blank"
          rel="noopener noreferrer"
          className={barItem}
        >
          <Navigation size={19} className="text-bosque" aria-hidden="true" />
          Cómo llegar
        </a>
      </nav>
    </>
  );
}
