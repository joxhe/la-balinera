"use client";

import { Navigation, Phone } from "lucide-react";
import { PHONE_TEL, WA_GENERAL, directionsLink, sedes } from "@/lib/site-data";
import { useSede } from "@/lib/sede-context";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";

export function FloatingActions() {
  const { activeId } = useSede();
  const activa = sedes.find((s) => s.id === activeId) ?? sedes[0];
  const activeDirections = directionsLink(activa.mapQuery);

  return (
    <>
      <a
        href={WA_GENERAL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="animate-pulse-ring fixed right-5 bottom-6 z-70 flex h-14.5 w-14.5 items-center justify-center rounded-full bg-brand shadow-[0_8px_24px_rgba(10,61,34,.35)] hover:bg-accent max-[760px]:bottom-22"
      >
        <WhatsAppIcon size={30} className="text-white" />
      </a>

      <div className="fixed inset-x-0 bottom-0 z-70 hidden grid-cols-3 border-t border-line-soft bg-white max-[760px]:grid">
        <a
          href={`tel:${PHONE_TEL}`}
          className="flex flex-col items-center gap-1 border-r border-line-soft py-2.5 text-[12px] font-semibold text-ink-soft"
        >
          <Phone size={18} className="text-brand" />
          Llamar
        </a>
        <a
          href={WA_GENERAL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 border-r border-line-soft py-2.5 text-[12px] font-semibold text-ink-soft"
        >
          <WhatsAppIcon size={18} className="text-brand" />
          WhatsApp
        </a>
        <a
          href={activeDirections}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 py-2.5 text-[12px] font-semibold text-ink-soft"
        >
          <Navigation size={18} className="text-brand" />
          Cómo llegar
        </a>
      </div>
    </>
  );
}
