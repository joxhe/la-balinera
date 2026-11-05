"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { LOGO_SIZE, LOGO_SRC, WA_GENERAL } from "@/lib/site-data";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";
import { cls } from "./ui";

const links = [
  { href: "/#inicio", label: "Inicio" },
  { href: "/#sectores", label: "Sectores" },
  { href: "/#productos", label: "Productos" },
  { href: "/#nosotros", label: "Nosotros" },
  { href: "/#sedes", label: "Sedes" },
  { href: "/#contacto", label: "Contacto" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const enMedidas = pathname.startsWith("/medidas");

  return (
    <header className="sticky top-0 z-60 border-b border-borde bg-white/95 backdrop-blur-md">
      <div className="container-site flex items-center gap-8 py-3.5">
        <Link href="/" aria-label="Almacén La Balinera — inicio" className="flex flex-none">
          <Image
            src={LOGO_SRC}
            alt="Almacén La Balinera — Balineras, retenedores y chumaceras"
            width={LOGO_SIZE.width}
            height={LOGO_SIZE.height}
            preload
            className="h-10 w-auto sm:h-11.5"
          />
        </Link>

        <nav
          aria-label="Principal"
          className="ml-auto hidden items-center gap-7 text-[15px] font-semibold lg:flex"
        >
          {links.map((l) => {
            const actual = enMedidas && l.label === "Productos";
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={actual ? "page" : undefined}
                className={`transition-colors hover:text-musgo ${actual ? "text-musgo" : "text-carbon"}`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <a
          href={WA_GENERAL}
          target="_blank"
          rel="noopener noreferrer"
          className={`${cls.btnBase} ${cls.btnDark} min-h-11.5 px-5 text-[15px] max-lg:hidden`}
        >
          <WhatsAppIcon size={18} />
          Cotizar por WhatsApp
        </a>

        <button
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="menu-movil"
          onClick={() => setOpen((v) => !v)}
          className="ml-auto flex h-11 w-11 flex-none items-center justify-center rounded-md border border-borde-2 bg-white text-carbon lg:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav
          id="menu-movil"
          aria-label="Menú móvil"
          className="container-site flex flex-col border-t border-borde bg-white pt-2 pb-4 lg:hidden"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center border-b border-[#EEEBE3] text-base font-semibold text-carbon last:border-b-0 hover:text-musgo"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={WA_GENERAL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${cls.btnBase} ${cls.btnDark} mt-3 min-h-12 text-[15px]`}
          >
            <WhatsAppIcon size={18} />
            Cotizar por WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}
