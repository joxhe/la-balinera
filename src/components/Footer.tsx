import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import {
  EMAIL,
  FACEBOOK_URL,
  HORARIO_SABADO,
  HORARIO_SEMANA,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LOGO_SRC,
  PHONE_DISPLAY,
  PHONE_TEL,
} from "@/lib/site-data";
import { FacebookIcon } from "./icons/FacebookIcon";
import { InstagramIcon } from "./icons/InstagramIcon";

export function Footer() {
  return (
    <footer className="bg-[#08301B] text-white/72">
      <div className="mx-auto grid max-w-6xl grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-8.5 px-5 pt-15 pb-7">
        <div>
          <div className="mb-4 inline-flex rounded-[10px] bg-white px-3.5 py-3">
            <Image
              src={LOGO_SRC}
              alt="Almacén La Balinera"
              width={1971}
              height={485}
              style={{ height: 42, width: "auto" }}
            />
          </div>
          <p className="text-[14.5px] leading-relaxed">
            Rodamientos, retenedores y chumaceras. Más de 40 años en Sincelejo, Sucre.
          </p>
        </div>

        <div>
          <span className="mb-3 block text-[12.5px] font-bold tracking-widest text-white uppercase">
            Sede 1
          </span>
          <span className="block text-[14.5px] leading-relaxed">
            Calle 28 No. 19-60, Local 1
            <br />
            Av. Luis Carlos Galán
          </span>
          <span className="mt-1.5 block text-[13.5px] leading-relaxed text-white/72">
            {HORARIO_SEMANA}
            <br />
            {HORARIO_SABADO}
          </span>
        </div>

        <div>
          <span className="mb-3 block text-[12.5px] font-bold tracking-widest text-white uppercase">
            Sede 2
          </span>
          <span className="block text-[14.5px] leading-relaxed">
            Calle 25 No. 18-53
            <br />
            Al lado del Sandra
          </span>
          <span className="mt-1.5 block text-[13.5px] leading-relaxed text-white/72">
            {HORARIO_SEMANA}
            <br />
            {HORARIO_SABADO}
          </span>
        </div>

        <div>
          <span className="mb-3 block text-[12.5px] font-bold tracking-widest text-white uppercase">
            Contacto
          </span>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={`tel:${PHONE_TEL}`}
              aria-label={`Llamar al ${PHONE_DISPLAY}`}
              title={PHONE_DISPLAY}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 hover:border-accent hover:text-accent"
            >
              <Phone size={17} />
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook de Almacén La Balinera"
              title="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 hover:border-accent hover:text-accent"
            >
              <FacebookIcon size={17} />
            </a>
            <a
              href={`mailto:${EMAIL}`}
              aria-label={`Escribir a ${EMAIL}`}
              title={EMAIL}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 hover:border-accent hover:text-accent"
            >
              <Mail size={17} />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${INSTAGRAM_HANDLE}`}
              title={INSTAGRAM_HANDLE}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 hover:border-accent hover:text-accent"
            >
              <InstagramIcon size={17} />
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl border-t border-white/10 px-5 pt-4.5 pb-22.5 text-[13px] text-white/45">
        © 2026 Almacén La Balinera · Sincelejo, Sucre, Colombia. Todos los derechos
        reservados.
      </div>
    </footer>
  );
}
