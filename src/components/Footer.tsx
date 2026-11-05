import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import {
  EMAIL,
  FACEBOOK_URL,
  HORARIO_SABADO,
  HORARIO_SEMANA,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LOGO_SIZE,
  LOGO_WHITE_SRC,
  PHONE_DISPLAY,
  PHONE_TEL,
  sedes,
} from "@/lib/site-data";
import { FacebookIcon } from "./icons/FacebookIcon";
import { InstagramIcon } from "./icons/InstagramIcon";

const social =
  "flex h-11 w-11 items-center justify-center rounded-full border border-marfil/25 text-marfil transition-colors hover:bg-marfil hover:text-carbon";

export function Footer() {
  return (
    <footer className="bg-carbon text-plata">
      <div className="container-site pt-10 sm:pt-16">
        <div className="grid grid-cols-2 gap-x-4 gap-y-6 border-b border-marfil/12 pb-8 sm:grid-cols-[repeat(auto-fit,minmax(220px,1fr))] sm:gap-x-12 sm:gap-y-10 sm:pb-10">
          <div className="col-span-2 sm:col-span-1">
            <Image
              src={LOGO_WHITE_SRC}
              alt="Almacén La Balinera"
              width={LOGO_SIZE.width}
              height={296}
              className="mb-4 h-11 w-auto sm:mb-4.5 sm:h-12.5"
            />
            <p className="text-sm leading-[1.65] sm:text-[14.5px]">
              Rodamientos, retenedores y chumaceras. Más de 40 años en Sincelejo, Sucre.
            </p>
          </div>

          {sedes.map((s) => (
            <div key={s.id}>
              <h3 className="mb-2 text-xs font-semibold tracking-[0.16em] text-marfil uppercase sm:mb-3.5 sm:text-[13px]">
                {s.name}
              </h3>
              <p className="text-[13.5px] leading-[1.6] sm:text-[14.5px] sm:leading-[1.65]">
                {s.address}
                <br />
                {s.reference}
              </p>
              <p className="mt-2 hidden text-[13.5px] leading-[1.65] text-gris-pie sm:block">
                {HORARIO_SEMANA}
                <br />
                {HORARIO_SABADO}
              </p>
            </div>
          ))}

          <p className="col-span-2 text-[13px] leading-[1.6] text-gris-pie sm:hidden">
            {HORARIO_SEMANA}
            <br />
            {HORARIO_SABADO}
          </p>

          <div className="col-span-2 sm:col-span-1">
            <h3 className="mb-2.5 text-xs font-semibold tracking-[0.16em] text-marfil uppercase sm:mb-3.5 sm:text-[13px]">
              Contacto
            </h3>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={`tel:${PHONE_TEL}`}
                aria-label={`Llamar al ${PHONE_DISPLAY}`}
                title={PHONE_DISPLAY}
                className={social}
              >
                <Phone size={18} strokeWidth={1.75} />
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook de Almacén La Balinera"
                title="Facebook"
                className={social}
              >
                <FacebookIcon size={18} />
              </a>
              <a href={`mailto:${EMAIL}`} aria-label={`Escribir a ${EMAIL}`} title={EMAIL} className={social}>
                <Mail size={18} strokeWidth={1.75} />
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${INSTAGRAM_HANDLE}`}
                title={INSTAGRAM_HANDLE}
                className={social}
              >
                <InstagramIcon size={18} />
              </a>
            </div>
          </div>
        </div>
        <p className="pt-5 pb-24 text-[12.5px] leading-normal text-gris-pie sm:pb-7 sm:text-[13px]">
          © 2026 Almacén La Balinera · Sincelejo, Sucre, Colombia. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
