import { Clock, MapPin, Phone } from "lucide-react";
import { HORARIO_SABADO, HORARIO_SEMANA, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site-data";

export function TopBar() {
  return (
    <div className="bg-carbon text-[13px] font-medium text-texto-claro-2">
      <div className="container-site flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2.5">
        <span className="inline-flex items-center gap-2">
          <Clock size={15} className="text-musgo-claro" aria-hidden="true" />
          {HORARIO_SEMANA} · {HORARIO_SABADO}
        </span>
        <span className="hidden items-center gap-6 md:inline-flex">
          <span className="inline-flex items-center gap-2">
            <MapPin size={15} className="text-musgo-claro" aria-hidden="true" />2 sedes en
            Sincelejo
          </span>
          <a
            href={`tel:${PHONE_TEL}`}
            className="inline-flex items-center gap-2 font-semibold text-marfil hover:text-musgo-claro"
          >
            <Phone size={15} className="text-musgo-claro" aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>
        </span>
      </div>
    </div>
  );
}
