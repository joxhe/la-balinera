import Image from "next/image";
import {
  EMAIL,
  HORARIO_SABADO,
  HORARIO_SEMANA,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LOGO_SRC,
  PHONE_DISPLAY,
  PHONE_TEL,
  WA_DISPLAY,
  WA_GENERAL,
} from "@/lib/site-data";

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
          <div className="flex flex-col gap-1.75 text-[14.5px]">
            <a href={`tel:${PHONE_TEL}`} className="text-white/72 hover:text-accent">
              Tel. {PHONE_DISPLAY}
            </a>
            <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="text-white/72 hover:text-accent">
              WhatsApp {WA_DISPLAY}
            </a>
            <a href={`mailto:${EMAIL}`} className="text-white/72 hover:text-accent">
              {EMAIL}
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-white/72 hover:text-accent">
              {INSTAGRAM_HANDLE}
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
