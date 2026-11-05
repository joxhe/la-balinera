"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import {
  ISOLOGO_WHITE_SRC,
  medidasHref,
  serieDe,
  waLink,
  type CategoriaMedidas,
  type Ref,
} from "@/lib/site-data";
import { Eyebrow } from "../ui";
import { BearingDiagram, type Cota } from "./BearingDiagram";

type Resumen = { slug: string; name: string; count: number };

type Props = {
  categoria: CategoriaMedidas;
  categorias: Resumen[];
  /** Líneas de producto que se cotizan sin tabla de medidas. */
  lineasSinMedidas: number;
};

type Unidad = "mm" | "in";

const cotas: { key: Cota; nombre: string; ayuda: string }[] = [
  { key: "d", nombre: "Diámetro interior.", ayuda: "Donde entra el eje." },
  { key: "D", nombre: "Diámetro exterior.", ayuda: "El alojamiento o caja." },
  { key: "B", nombre: "Ancho.", ayuda: "El espesor del rodamiento." },
];

function formato(n: number, unidad: Unidad) {
  if (unidad === "mm") return `${n.toLocaleString("es-CO", { maximumFractionDigits: 2 })} mm`;
  return `${(n / 25.4).toLocaleString("es-CO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} in`;
}

const normalizar = (s: string) => s.toLowerCase().replace(/\s+/g, "");

export function CatalogoMedidas({ categoria, categorias, lineasSinMedidas }: Props) {
  const { slug, name, tipo, image, refs } = categoria;

  const [serie, setSerie] = useState(categoria.serieInicial);
  const [query, setQuery] = useState("");
  const [unidad, setUnidad] = useState<Unidad>("mm");
  const [hover, setHover] = useState<string | null>(null);
  const [resaltada, setResaltada] = useState<Cota | null>(null);

  const series = useMemo(() => {
    const set = new Set<string>();
    refs.forEach(([ref]) => {
      const s = serieDe(slug, ref);
      if (s) set.add(s);
    });
    return [...set].sort();
  }, [refs, slug]);

  const q = normalizar(query);
  const serieActiva = q ? "Todas" : serie;

  const filtradas = useMemo(() => {
    const qNum = q.replace(",", ".");
    return refs.filter((r) => {
      if (q) {
        return (
          normalizar(r[0]).includes(q) ||
          String(r[1]) === qNum ||
          String(r[2]) === qNum ||
          String(r[3]) === qNum
        );
      }
      return serieActiva === "Todas" || serieDe(slug, r[0]) === serieActiva;
    });
  }, [refs, q, serieActiva, slug]);

  const enDibujo: Ref =
    (hover ? filtradas.find((r) => r[0] === hover) : undefined) ?? filtradas[0] ?? refs[0];
  const [refDibujo, dDib, DDib, BDib] = enDibujo;

  const dimHandlers = (c: Cota) => ({
    onMouseEnter: () => setResaltada(c),
    onMouseLeave: () => setResaltada(null),
  });

  return (
    <>
      {/* Encabezado */}
      <section className="relative overflow-hidden bg-bosque text-marfil">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <Image
            src={ISOLOGO_WHITE_SRC}
            alt=""
            width={299}
            height={296}
            className="absolute -top-30 -right-22 w-115 max-w-none opacity-5"
          />
        </div>
        <div className="container-site relative pt-8 pb-10 sm:pt-10 sm:pb-12">
          <nav aria-label="Ruta" className="mb-6 sm:mb-7">
            <ol className="flex flex-wrap gap-2 text-sm text-plata">
              <li>
                <Link href="/" className="text-texto-claro-2 underline underline-offset-2 hover:text-marfil">
                  Inicio
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/#productos" className="text-plata hover:text-marfil">
                  Catálogo
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-marfil">
                {name}
              </li>
            </ol>
          </nav>
          <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-7">
            <div className="min-w-0 flex-[1_1_560px]">
              <Eyebrow tone="dark" className="mb-3.5">
                Catálogo técnico · {tipo}
              </Eyebrow>
              <h1 className="hero-in mb-3.5 font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-none font-bold tracking-[-0.02em] text-balance">
                {name}
              </h1>
              <p className="max-w-155 text-base leading-[1.6] text-texto-claro sm:text-[17px]">
                {refs.length} referencias con medidas en milímetros y pulgadas. Encuentra la tuya
                por número o por medida y cotízala en un clic.
              </p>
            </div>
            <div className="w-full min-w-0 flex-[0_1_360px] sm:min-w-65">
              <div className="relative aspect-4/3 overflow-hidden rounded-lg bg-papel shadow-[0_0_0_1px_rgba(244,242,235,.16),0_24px_48px_rgba(0,0,0,.3)]">
                <Image
                  key={slug}
                  src={image}
                  alt={name}
                  fill
                  preload
                  sizes="(max-width: 640px) 100vw, 360px"
                  className="photo-in object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contenido */}
      <div className="bg-marfil">
        <div className="container-site flex flex-wrap items-start gap-6 pt-8 pb-16 sm:gap-8 sm:pt-12 sm:pb-22">
          <aside aria-label="Categorías" className="w-full min-w-0 lg:w-auto lg:flex-[1_1_240px]">
            <h2 className="mb-3 text-xs font-semibold tracking-[0.16em] text-grafito uppercase sm:mb-3.5">
              Categorías con medidas
            </h2>
            <ul className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-2 [scrollbar-width:thin] lg:mx-0 lg:mb-7 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
              {categorias.map((c) => {
                const actual = c.slug === slug;
                return (
                  <li key={c.slug} className="flex-none lg:flex-auto">
                    <Link
                      href={medidasHref(c.slug)}
                      scroll={false}
                      aria-current={actual ? "page" : undefined}
                      className={`flex min-h-11.5 w-full items-center justify-between gap-3 rounded-md border px-3.5 py-2.5 text-left text-sm leading-[1.3] font-semibold transition-colors ${
                        actual
                          ? "border-bosque bg-bosque text-marfil"
                          : "border-borde bg-white text-carbon hover:border-plata"
                      }`}
                    >
                      <span className="whitespace-nowrap lg:whitespace-normal">{c.name}</span>
                      <span className="flex-none text-[13px] tabular-nums opacity-85">{c.count}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="hidden rounded-lg border border-borde bg-white p-5 lg:block">
              <span className="mb-1.5 block font-display text-lg font-semibold text-bosque">
                {lineasSinMedidas} líneas más
              </span>
              <span className="mb-3 block text-sm leading-[1.55] text-grafito">
                Cubos de rueda, rodamientos lineales, o-rings, grasas, extractores y más se cotizan
                por foto o referencia.
              </span>
              <Link href="/#productos" className="text-sm font-semibold text-musgo hover:text-bosque">
                Ver todas las líneas
              </Link>
            </div>
          </aside>

          <div className="flex min-w-0 flex-[999_1_640px] flex-col gap-5 sm:gap-6">
            {/* Cómo leer las medidas */}
            <section
              aria-labelledby="medidas-t"
              className="flex flex-wrap items-center gap-x-10 gap-y-6 rounded-lg border border-borde bg-white p-5 sm:px-8 sm:py-7"
            >
              <figure className="m-0 max-w-95 min-w-0 flex-[1_1_300px]">
                <BearingDiagram
                  d={dDib}
                  D={DDib}
                  B={BDib}
                  resaltada={resaltada}
                  ariaLabel={`Diagrama del rodamiento ${refDibujo}: diámetro interior d ${formato(dDib, unidad)}, diámetro exterior D ${formato(DDib, unidad)}, ancho B ${formato(BDib, unidad)}`}
                />
                <figcaption className="mt-3.5">
                  <div className="flex flex-wrap items-center gap-2 tabular-nums">
                    <span className="mr-1 font-display text-lg font-bold text-bosque">
                      Ref. {refDibujo}
                    </span>
                    {(
                      [
                        ["d", dDib],
                        ["D", DDib],
                        ["B", BDib],
                      ] as const
                    ).map(([k, v]) => (
                      <span
                        key={k}
                        className="rounded-full bg-marfil px-2.5 py-1 text-[13px] font-semibold text-carbon"
                      >
                        {k} {formato(v, unidad)}
                      </span>
                    ))}
                  </div>
                  <p className="mt-2 text-[13px] text-grafito">
                    Pasa el cursor o toca una referencia de la tabla y el dibujo toma sus
                    proporciones.
                  </p>
                </figcaption>
              </figure>
              <div className="min-w-0 flex-[1_1_300px]">
                <h2
                  id="medidas-t"
                  className="mb-4 font-display text-2xl font-semibold text-bosque"
                >
                  Cómo leer las medidas
                </h2>
                <dl className="mb-4.5 flex flex-col gap-0.5 text-[15px] leading-normal">
                  {cotas.map((c) => (
                    <div
                      key={c.key}
                      {...dimHandlers(c.key)}
                      className="grid grid-cols-[36px_1fr] items-baseline gap-3 rounded-md px-2 py-1.5 transition-colors hover:bg-marfil"
                    >
                      <dt className="font-display text-xl font-bold text-musgo">{c.key}</dt>
                      <dd className="m-0 text-carbon">
                        <strong>{c.nombre}</strong> <span className="text-grafito">{c.ayuda}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="rounded-md bg-marfil px-3.5 py-3 text-sm leading-[1.55] text-grafito">
                  ¿La referencia está borrosa? Mide d, D y B con un calibrador y búscala por
                  medida.
                </p>
              </div>
            </section>

            {/* Herramientas */}
            <section aria-label="Buscar y filtrar" className="flex flex-col gap-4">
              <div className="flex flex-wrap items-stretch gap-3">
                <div className="min-w-0 flex-[1_1_360px]">
                  <label htmlFor="buscar-medida" className="sr-only">
                    Buscar por referencia o medida
                  </label>
                  <div className="flex min-h-13 items-center gap-2.5 rounded-md border border-borde-campo bg-white pr-2 pl-4 focus-within:border-bosque">
                    <Search size={18} className="flex-none text-grafito" aria-hidden="true" />
                    <input
                      id="buscar-medida"
                      type="search"
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setHover(null);
                      }}
                      placeholder="Referencia o medida en mm (ej. 6205 o 25)"
                      className="min-w-0 flex-1 bg-transparent py-3 text-base font-medium text-carbon outline-none placeholder:text-gris"
                    />
                    {query && (
                      <button
                        type="button"
                        aria-label="Borrar búsqueda"
                        onClick={() => {
                          setQuery("");
                          setHover(null);
                        }}
                        className="flex h-10 w-10 flex-none cursor-pointer items-center justify-center rounded bg-marfil text-carbon"
                      >
                        <X size={18} />
                      </button>
                    )}
                  </div>
                </div>
                <div
                  role="group"
                  aria-label="Unidades"
                  className="flex flex-none rounded-md border border-borde-campo bg-white p-1"
                >
                  {(
                    [
                      ["mm", "Milímetros"],
                      ["in", "Pulgadas"],
                    ] as const
                  ).map(([u, label]) => {
                    const activo = u === unidad;
                    return (
                      <button
                        key={u}
                        type="button"
                        aria-pressed={activo}
                        onClick={() => setUnidad(u)}
                        className={`min-h-10.5 min-w-26 cursor-pointer rounded px-3.5 text-sm font-semibold transition-colors ${
                          activo ? "bg-bosque text-marfil" : "bg-transparent text-carbon hover:bg-marfil"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {series.length > 0 && (
                <div role="group" aria-label="Serie" className="flex flex-wrap items-center gap-2">
                  <span className="mr-1.5 text-[13px] font-semibold tracking-[0.12em] text-grafito uppercase">
                    Serie
                  </span>
                  {["Todas", ...series].map((s) => {
                    const activo = s === serieActiva;
                    return (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={activo}
                        onClick={() => {
                          setSerie(s);
                          setQuery("");
                          setHover(null);
                        }}
                        className={`min-h-10 cursor-pointer rounded-full border px-4 text-sm font-semibold tabular-nums transition-colors ${
                          activo
                            ? "border-bosque bg-bosque text-marfil"
                            : "border-borde-2 bg-white text-carbon hover:border-bosque"
                        }`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Tabla */}
            <section
              aria-labelledby="tabla-t"
              className="overflow-hidden rounded-lg border border-borde bg-white"
            >
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-borde px-4 py-4 sm:px-6 sm:py-4.5">
                <h2 id="tabla-t" className="font-display text-xl font-semibold text-bosque">
                  Tabla de medidas
                </h2>
                <span aria-live="polite" className="text-sm text-grafito tabular-nums">
                  Mostrando {filtradas.length} de {refs.length} referencias
                </span>
              </div>

              {filtradas.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-150 border-collapse tabular-nums">
                    <thead>
                      <tr className="bg-marfil text-left">
                        <th
                          scope="col"
                          className="px-4 py-3 text-xs font-semibold tracking-[0.12em] text-grafito uppercase sm:px-6"
                        >
                          Referencia
                        </th>
                        {cotas.map((c) => (
                          <th
                            key={c.key}
                            scope="col"
                            {...dimHandlers(c.key)}
                            className="px-4 py-3 text-xs font-semibold tracking-[0.12em] text-grafito uppercase"
                          >
                            {/* La letra va sin mayúsculas forzadas: d y D son medidas distintas. */}
                            <span className="font-display text-sm font-bold text-musgo normal-case">
                              {c.key}
                            </span>{" "}
                            · {c.key === "d" ? "Interior" : c.key === "D" ? "Exterior" : "Ancho"}
                          </th>
                        ))}
                        <th
                          scope="col"
                          className="px-4 py-3 text-right text-xs font-semibold tracking-[0.12em] text-grafito uppercase sm:px-6"
                        >
                          Cotizar
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtradas.map((r, i) => {
                        const visible = r[0] === refDibujo;
                        return (
                          <tr
                            key={`${r[0]}-${i}`}
                            onMouseEnter={() => setHover(r[0])}
                            onFocus={() => setHover(r[0])}
                            onClick={() => setHover(r[0])}
                            className={`border-t border-[#EEEBE3] transition-colors ${
                              visible ? "bg-musgo-tenue" : i % 2 ? "bg-[#FAF9F5]" : "bg-white"
                            }`}
                          >
                            <th
                              scope="row"
                              className="px-4 py-2.5 text-left font-display text-lg font-bold whitespace-nowrap text-bosque sm:px-6"
                            >
                              {r[0]}
                            </th>
                            <td className="px-4 py-2.5 text-[15px] text-carbon">{formato(r[1], unidad)}</td>
                            <td className="px-4 py-2.5 text-[15px] text-carbon">{formato(r[2], unidad)}</td>
                            <td className="px-4 py-2.5 text-[15px] text-carbon">{formato(r[3], unidad)}</td>
                            <td className="px-4 py-1.5 text-right sm:px-6">
                              <a
                                href={waLink(`Hola, necesito cotizar la referencia ${r[0]} (${name})`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Cotizar referencia ${r[0]}`}
                                className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-plata px-3.5 text-sm font-semibold text-bosque transition-colors hover:border-bosque hover:bg-bosque hover:text-marfil"
                              >
                                Cotizar
                                <ArrowRight size={14} aria-hidden="true" />
                              </a>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="px-6 py-10 text-center">
                  <span className="mb-2 block font-display text-[22px] font-semibold text-bosque">
                    No está en el catálogo cargado
                  </span>
                  <span className="mb-4.5 block text-[15px] text-grafito">
                    Puede que la tengamos en bodega. Escríbenos y la buscamos por ti.
                  </span>
                  <a
                    href={waLink("Hola, busco una referencia que no encontré en la web:")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center rounded-md bg-bosque px-5 text-[15px] font-semibold text-marfil transition-colors hover:bg-bosque-hover"
                  >
                    Preguntar por WhatsApp
                  </a>
                </div>
              )}
            </section>
            <p className="text-[13px] leading-[1.6] text-grafito">
              Medidas nominales de referencia. Confirma disponibilidad, marca y precio al cotizar.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
