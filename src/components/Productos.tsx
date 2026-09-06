"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { productos, tiposFiltro, waLink, type ProductoCategoria } from "@/lib/site-data";
import { Reveal } from "./Reveal";

export function Productos() {
  const [tipo, setTipo] = useState<(typeof tiposFiltro)[number]>("Todos");
  const [selSlug, setSelSlug] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const filtrados = useMemo(
    () => (tipo === "Todos" ? productos : productos.filter((p) => p.tipo === tipo)),
    [tipo]
  );

  const seleccionado: ProductoCategoria | null =
    productos.find((p) => p.slug === selSlug && p.medidas.length > 0) ?? null;

  useEffect(() => {
    if (seleccionado) {
      panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [seleccionado]);

  return (
    <section id="productos" className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div className="min-w-95 flex-1">
            <span className="mb-3.5 block text-[13px] font-bold tracking-widest text-brand uppercase">
              Productos
            </span>
            <h2 className="mb-3 text-[28px] leading-tight font-extrabold tracking-tight text-ink sm:text-4xl">
              Líneas de producto
            </h2>
            <p className="max-w-140 text-lg text-ink-soft">
              Elige el tipo de rodamiento, abre la categoría y consulta las medidas en
              milímetros y pulgadas. Cada referencia abre WhatsApp con el mensaje ya
              escrito.
            </p>
          </div>
          <label className="flex flex-none flex-col gap-1.75">
            <span className="text-[13px] font-bold tracking-wide text-ink-soft uppercase">
              Filtrar por sector
            </span>
            <select
              value={tipo}
              onChange={(e) => {
                setTipo(e.target.value as (typeof tiposFiltro)[number]);
                setSelSlug(null);
              }}
              className="min-w-55 cursor-pointer rounded-[10px] border-[1.5px] border-line px-4 py-3.25 text-base font-semibold text-ink focus:border-brand focus:outline-none"
            >
              {tiposFiltro.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
        </Reveal>

        {seleccionado && (
          <div
            ref={panelRef}
            className="mb-6 scroll-mt-24 overflow-hidden rounded-[14px] border-[1.5px] border-brand bg-white shadow-[0_12px_34px_rgba(17,24,39,.09)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3.5 border-b border-line-soft bg-surface px-5.5 py-5">
              <span className="block">
                <span className="block text-[12.5px] font-bold tracking-widest text-brand uppercase">
                  Medidas
                </span>
                <span className="block text-[19px] font-extrabold tracking-tight">
                  {seleccionado.name}
                </span>
              </span>
              <button
                type="button"
                onClick={() => setSelSlug(null)}
                className="rounded-lg border border-line px-3.5 py-2.25 text-sm font-bold text-ink-soft hover:border-brand hover:text-brand"
              >
                Cerrar
              </button>
            </div>
            <div className="max-h-125 overflow-y-auto overflow-x-auto">
              <table className="w-full min-w-160 border-collapse">
                <thead className="sticky top-0 z-10">
                  <tr className="bg-white">
                    <th className="border-b border-line-soft px-5.5 py-3.5 text-left text-[12.5px] font-bold tracking-wide text-ink-soft uppercase">
                      Referencia
                    </th>
                    <th className="border-b border-line-soft px-4 py-3.5 text-left text-[12.5px] font-bold tracking-wide text-ink-soft uppercase">
                      Ø interior (d)
                    </th>
                    <th className="border-b border-line-soft px-4 py-3.5 text-left text-[12.5px] font-bold tracking-wide text-ink-soft uppercase">
                      Ø exterior (D)
                    </th>
                    <th className="border-b border-line-soft px-4 py-3.5 text-left text-[12.5px] font-bold tracking-wide text-ink-soft uppercase">
                      Ancho (B)
                    </th>
                    <th className="border-b border-line-soft px-5.5 py-3.5 text-right text-[12.5px] font-bold tracking-wide text-ink-soft uppercase">
                      &nbsp;
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {seleccionado.medidas.map((m) => (
                    <tr key={m.ref} className="border-b border-[#F1F4F3] hover:bg-surface-alt">
                      <td className="px-5.5 py-3.75 font-mono text-[15.5px] font-extrabold text-ink">
                        {m.ref}
                      </td>
                      <td className="px-4 py-3.75 text-[15px] text-ink">
                        {m.d} <span className="text-ink-faint">· {m.dIn}</span>
                      </td>
                      <td className="px-4 py-3.75 text-[15px] text-ink">
                        {m.D} <span className="text-ink-faint">· {m.DIn}</span>
                      </td>
                      <td className="px-4 py-3.75 text-[15px] text-ink">
                        {m.B} <span className="text-ink-faint">· {m.BIn}</span>
                      </td>
                      <td className="px-5.5 py-3.75 text-right">
                        <a
                          href={waLink(`Hola, necesito cotizar la referencia ${m.ref} (${seleccionado.name})`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-lg border border-line px-3.25 py-2 text-[13.5px] font-bold whitespace-nowrap text-brand hover:border-brand hover:bg-brand hover:text-white"
                        >
                          Cotizar
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4.5">
          {filtrados.map((p, i) => {
            const tieneMedidas = p.medidas.length > 0;
            return (
              <Reveal
                key={p.slug}
                delay={(i % 6) * 60}
                className={`flex flex-col overflow-hidden rounded-[13px] border-[1.5px] bg-white hover:shadow-[0_8px_24px_rgba(17,24,39,.09)] ${
                  p.slug === selSlug ? "border-brand" : "border-line-soft"
                }`}
              >
                {tieneMedidas ? (
                  <button
                    type="button"
                    onClick={() => setSelSlug(p.slug === selSlug ? null : p.slug)}
                    className="block cursor-pointer text-left"
                  >
                    <ProductoFoto p={p} />
                    <ProductoTexto p={p} />
                  </button>
                ) : (
                  <div>
                    <ProductoFoto p={p} />
                    <ProductoTexto p={p} />
                  </div>
                )}
                <div className="mt-auto flex gap-2 px-3.75 pb-3.75">
                  {tieneMedidas && (
                    <button
                      type="button"
                      onClick={() => setSelSlug(p.slug === selSlug ? null : p.slug)}
                      className="flex min-h-11 flex-1 items-center justify-center rounded-lg bg-surface px-2.5 text-[13.5px] font-bold text-ink hover:bg-[#E6EBE8]"
                    >
                      Medidas
                    </button>
                  )}
                  <a
                    href={waLink(`Hola, necesito cotizar: ${p.name}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 flex-1 items-center justify-center rounded-lg border border-line px-2.5 text-center text-[13.5px] font-bold text-brand hover:border-brand hover:bg-brand hover:text-white"
                  >
                    Cotizar
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProductoFoto({ p }: { p: ProductoCategoria }) {
  if (p.imagePending) {
    return (
      <div className="placeholder-grid relative flex aspect-square items-end border-b border-line-soft p-3">
        <span className="rounded-md border border-line bg-white px-2 py-1 font-mono text-[10px] text-ink-soft">
          foto pendiente
        </span>
      </div>
    );
  }
  return (
    <div className="relative aspect-square bg-surface">
      <Image
        src={p.image}
        alt={p.name}
        fill
        sizes="(max-width: 640px) 50vw, 200px"
        className="object-cover"
        style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined}
      />
    </div>
  );
}

function ProductoTexto({ p }: { p: ProductoCategoria }) {
  return (
    <div className="flex flex-col gap-1.25 px-3.75 pt-3.75 pb-3">
      <span className="text-[15px] leading-snug font-bold tracking-tight text-ink text-pretty">
        {p.name}
      </span>
      <span className="text-[12.5px] leading-snug text-ink-faint">{p.sub}</span>
    </div>
  );
}
