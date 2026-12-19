"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Box, X } from "lucide-react";
import { cls } from "../ui";

export type Modelo3D = {
  /** Página del modelo (generada con la skill Teardown, en /public/3d). */
  src: string;
  poster: string;
  referencia: string;
  titulo: string;
  texto: string;
};

/**
 * Tarjeta que abre un modelo 3D interactivo a pantalla completa. El iframe solo se carga al abrir,
 * así la página del catálogo no paga los ~750 KB del modelo si nadie lo usa.
 */
export function Visor3D({ modelo }: { modelo: Modelo3D }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [abierto, setAbierto] = useState(false);

  const abrir = () => {
    setAbierto(true);
    dialogo.current?.showModal();
  };
  const cerrar = () => dialogo.current?.close();

  return (
    <>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 overflow-hidden rounded-lg bg-bosque p-3 text-marfil sm:flex-nowrap sm:pr-4">
        <div className="relative h-20 w-24 flex-none overflow-hidden rounded-md bg-marfil">
          <Image src={modelo.poster} alt="" fill sizes="96px" className="object-cover" />
        </div>
        <div className="min-w-0 flex-[1_1_200px]">
          <p className="mb-1 text-[11px] font-semibold tracking-[0.16em] text-musgo-claro uppercase">
            Nuevo · modelo 3D
          </p>
          <p className="font-display text-lg leading-tight font-bold">{modelo.titulo}</p>
          <p className="mt-0.5 text-sm leading-snug text-texto-claro">{modelo.texto}</p>
        </div>
        <button
          type="button"
          onClick={abrir}
          className={`${cls.btnBase} ${cls.btnMoss} min-h-11 w-full cursor-pointer px-4 text-sm sm:w-auto sm:flex-none`}
        >
          <Box size={17} aria-hidden="true" />
          Abrir en 3D
        </button>
      </div>

      <dialog
        ref={dialogo}
        onClose={() => setAbierto(false)}
        aria-label={`${modelo.titulo}: modelo 3D interactivo`}
        className="fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none bg-marfil p-0 backdrop:bg-bosque/60"
      >
        {abierto && (
          <iframe
            src={modelo.src}
            title={`Modelo 3D ${modelo.referencia}`}
            className="block h-full w-full border-0"
            allow="fullscreen"
          />
        )}
        <button
          type="button"
          onClick={cerrar}
          className="absolute top-3 left-3 flex min-h-11 cursor-pointer items-center gap-2 rounded-md bg-bosque px-4 text-sm font-semibold text-marfil shadow-lg hover:bg-bosque-hover"
        >
          <X size={18} aria-hidden="true" />
          Cerrar
        </button>
      </dialog>
    </>
  );
}
