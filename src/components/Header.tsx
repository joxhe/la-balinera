"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { LOGO_SRC } from "@/lib/site-data";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#sectores", label: "Sectores" },
  { href: "#productos", label: "Productos" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#sedes", label: "Sedes" },
  { href: "#contacto", label: "Contacto" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-60 border-b border-line-soft bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center gap-5 px-5 py-3.5">
        <a href="#inicio" className="flex flex-none items-center">
          <Image
            src={LOGO_SRC}
            alt="Almacén La Balinera — Balineras, retenedores y chumaceras"
            width={1971}
            height={485}
            priority
            style={{ height: 46, width: "auto" }}
          />
        </a>

        <nav className="ml-auto hidden flex-wrap items-center gap-x-5.5 gap-y-2 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[15px] font-semibold text-ink-soft hover:text-brand"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
          className="ml-auto flex h-11 w-11 flex-none items-center justify-center rounded-lg border border-line text-ink md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line-soft bg-white px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3.5">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-[15px] font-semibold text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
