"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import {
  ISOLOGO_WHITE_SRC,
  medidasHref,
  pulgadas,
  serieDe,
  waLink,
  type CategoriaMedidas,
  type Ref,
} from "@/lib/site-data";
import { WhatsAppIcon } from "../icons/WhatsAppIcon";
import { Eyebrow, cls } from "../ui";
import { BearingDiagram, type Cota, type TipoDibujo } from "./BearingDiagram";
import { Visor3D, type Modelo3D } from "./Visor3D";

/** Categorías con modelo 3D interactivo (generado con la skill Teardown, ver /3d/README.md). */
const MODELOS_3D: Record<string, Modelo3D> = {
  rigido: {
    src: "/3d/rodamiento-6205.html",
    poster: "/3d/rodamiento-6205.jpg",
    referencia: "6205",
    titulo: "Desarma un 6205 en 3D",
    texto: "Gíralo, córtalo, sepáralo pieza por pieza y mira cómo se leen d, D y B.",
  },
  conico: {
    src: "/3d/rodamiento-30205.html",
    poster: "/3d/rodamiento-30205.jpg",
    referencia: "30205",
    titulo: "Desarma un 30205 en 3D",
    texto: "Separa la copa del cono, mira los rodillos cónicos de cerca y cómo se mide el ancho total T.",
  },
  direccion: {
    src: "/3d/rodamiento-30205.html",
    poster: "/3d/rodamiento-30205.jpg",
    referencia: "30205",
    titulo: "Mira por dentro un rodamiento cónico",
    texto: "Mismo tipo de rodamiento: copa, cono y rodillos cónicos. Desármalo y mira cómo se leen sus medidas.",
  },
  dac: {
    src: "/3d/balinera-dac25520037.html",
    poster: "/3d/balinera-dac25520037.jpg",
    referencia: "DAC25520037",
    titulo: "Desarma una DAC25520037 en 3D",
    texto: "Dos hileras de bolas, aro interior partido en dos y sellos a los lados. Córtala y mira cómo se leen d, D y B.",
  },
  axial: {
    src: "/3d/rodamiento-51105.html",
    poster: "/3d/rodamiento-51105.jpg",
    referencia: "51105",
    titulo: "Desarma un 51105 en 3D",
    texto: "Dos arandelas y una corona de bolas: sepáralas, córtalas y mira cómo se leen d, D y la altura H.",
  },
  agujas: {
    src: "/3d/rodamiento-hk1512.html",
    poster: "/3d/rodamiento-hk1512.jpg",
    referencia: "HK1512",
    titulo: "Desarma un HK1512 en 3D",
    texto: "Copa embutida, jaula y 16 agujas que ruedan directo sobre el eje. Sácalo del eje y míralo por dentro.",
  },
  chumaceras: {
    src: "/3d/chumacera-ucp204.html",
    poster: "/3d/chumacera-ucp204.jpg",
    referencia: "UCP204",
    titulo: "Desarma una chumacera UCP204 en 3D",
    texto: "Saca el inserto del soporte, mira los prisioneros y la grasera, y cómo se leen d, L y B.",
  },
};

type Resumen = { slug: string; name: string; count: number };

type Props = {
  categoria: CategoriaMedidas;
  categorias: Resumen[];
  /** Líneas de producto que se cotizan sin tabla de medidas. */
  lineasSinMedidas: number;
};

type Unidad = "mm" | "in";

type DefCota = { key: Cota; letra: string; nombre: string; corto: string; ayuda: string };

/** Qué ilustración usa cada categoría del catálogo. */
const DIBUJO: Record<string, TipoDibujo> = {
  rigido: "bolas",
  axial: "axial",
  conico: "conico",
  direccion: "conico", // sus referencias son de rodillos cónicos
  agujas: "agujas",
  dac: "doble",
  aire: "doble",
  chumaceras: "chumacera",
  crucetas: "cruceta",
  sellos: "sello",
};

const ANULAR: DefCota[] = [
  { key: "d", letra: "d", nombre: "Diámetro interior", corto: "Interior", ayuda: "Donde entra el eje." },
  { key: "D", letra: "D", nombre: "Diámetro exterior", corto: "Exterior", ayuda: "El alojamiento o caja." },
  { key: "B", letra: "B", nombre: "Ancho", corto: "Ancho", ayuda: "El espesor del rodamiento." },
];

const COTAS: Record<TipoDibujo, DefCota[]> = {
  bolas: ANULAR,
  doble: ANULAR,
  conico: ANULAR,
  agujas: ANULAR,
  axial: [
    ANULAR[0],
    ANULAR[1],
    { key: "B", letra: "H", nombre: "Altura", corto: "Alto", ayuda: "Las dos arandelas juntas." },
  ],
  sello: [
    { key: "d", letra: "d", nombre: "Diámetro del eje", corto: "Eje", ayuda: "Donde apoya el labio." },
    { key: "D", letra: "D", nombre: "Diámetro del alojamiento", corto: "Alojamiento", ayuda: "Donde se encaja el retén." },
    { key: "B", letra: "B", nombre: "Ancho", corto: "Ancho", ayuda: "El espesor del retén." },
  ],
  cruceta: [
    { key: "d", letra: "d", nombre: "Diámetro de copa", corto: "Copa", ayuda: "Copas del primer par." },
    { key: "D", letra: "L", nombre: "Largo total", corto: "Largo", ayuda: "De copa a copa." },
    { key: "B", letra: "d₂", nombre: "Copa del otro par", corto: "Copa 2", ayuda: "Si las copas son iguales, coincide con d." },
  ],
  chumacera: [
    { key: "d", letra: "d", nombre: "Diámetro del eje", corto: "Eje", ayuda: "Donde entra el eje." },
    { key: "D", letra: "L", nombre: "Largo total", corto: "Largo", ayuda: "De extremo a extremo de la base." },
    { key: "B", letra: "B", nombre: "Ancho", corto: "Ancho", ayuda: "Ancho del rodamiento." },
  ],
};

const NOMBRE_DIBUJO: Record<TipoDibujo, string> = {
  bolas: "del rodamiento de bolas",
  doble: "del rodamiento de doble hilera",
  conico: "del rodamiento de rodillos cónicos",
  agujas: "del rodamiento de agujas",
  axial: "del rodamiento axial",
  sello: "del retén",
  cruceta: "de la cruceta",
  chumacera: "de la chumacera",
};

/** Animaciones solo si la persona no pidió reducir el movimiento (en el servidor: quieto). */
const REDUCIR = "(prefers-reduced-motion: reduce)";
function useConMovimiento() {
  return useSyncExternalStore(
    (avisar) => {
      const m = window.matchMedia(REDUCIR);
      m.addEventListener("change", avisar);
      return () => m.removeEventListener("change", avisar);
    },
    () => !window.matchMedia(REDUCIR).matches,
    () => false,
  );
}

function formato(n: number, unidad: Unidad) {
  if (unidad === "in") return pulgadas(n);
  return `${n.toLocaleString("es-CO", { maximumFractionDigits: 2 })} mm`;
}

const normalizar = (s: string) => s.toLowerCase().replace(/\s+/g, "");

export function CatalogoMedidas({ categoria, categorias, lineasSinMedidas }: Props) {
  const { slug, name, tipo, image, refs } = categoria;
  const dibujo: TipoDibujo = DIBUJO[slug] ?? "bolas";
  const cotas = COTAS[dibujo];
  const letras = Object.fromEntries(cotas.map((c) => [c.key, c.letra])) as Record<Cota, string>;
  const animar = useConMovimiento();

  const [serie, setSerie] = useState(categoria.serieInicial);
  const [query, setQuery] = useState("");
  const [unidad, setUnidad] = useState<Unidad>("mm");
  // La fila bajo el cursor se previsualiza; la fila tocada queda fijada.
  const [hover, setHover] = useState<string | null>(null);
  const [fijada, setFijada] = useState<string | null>(null);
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

  const buscar = (ref: string | null) => (ref ? filtradas.find((r) => r[0] === ref) : undefined);
  const enDibujo: Ref = buscar(hover) ?? buscar(fijada) ?? filtradas[0] ?? refs[0];
  const [refDibujo, dDib, DDib, BDib] = enDibujo;
  const valores: Record<Cota, number> = { d: dDib, D: DDib, B: BDib };

  const reiniciarSeleccion = () => {
    setHover(null);
    setFijada(null);
  };

  const resaltar = (c: Cota) => ({
    onMouseEnter: () => setResaltada(c),
    onMouseLeave: () => setResaltada(null),
  });

  const waRef = (ref: string) => waLink(`Hola, necesito cotizar la referencia ${ref} (${name})`);

  const ariaDibujo = `Dibujo ${NOMBRE_DIBUJO[dibujo]} ${refDibujo}: ${cotas
    .map((c) => `${c.nombre} ${c.letra} ${formato(valores[c.key], unidad)}`)
    .join(", ")}`;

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

      {/* Contenido: categorías · herramientas + tabla · ficha fija con el dibujo */}
      <div className="bg-marfil">
        <div className="container-site grid grid-cols-1 items-start gap-5 pt-7 pb-16 sm:pt-10 sm:pb-22 lg:grid-cols-[minmax(0,1fr)_320px] lg:grid-rows-[auto_auto_1fr] lg:gap-6 xl:grid-cols-[210px_minmax(0,1fr)_320px] xl:grid-rows-[auto_1fr] xl:gap-7">
          {/* Categorías */}
          <aside
            aria-label="Categorías"
            className="min-w-0 lg:col-span-2 xl:col-span-1 xl:col-start-1 xl:row-span-2 xl:row-start-1"
          >
            <h2 className="mb-3 text-xs font-semibold tracking-[0.16em] text-grafito uppercase">
              Categorías con medidas
            </h2>
            <ul className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-2 [scrollbar-width:thin] lg:flex-wrap lg:overflow-visible lg:pb-0 xl:mx-0 xl:mb-7 xl:flex-col xl:flex-nowrap xl:px-0">
              {categorias.map((c) => {
                const actual = c.slug === slug;
                return (
                  <li key={c.slug} className="flex-none xl:flex-auto">
                    <Link
                      href={medidasHref(c.slug)}
                      scroll={false}
                      aria-current={actual ? "page" : undefined}
                      className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-md border px-3.5 py-2 text-left text-sm leading-[1.3] font-semibold transition-colors ${
                        actual
                          ? "border-bosque bg-bosque text-marfil"
                          : "border-borde bg-white text-carbon hover:border-plata"
                      }`}
                    >
                      <span className="whitespace-nowrap xl:whitespace-normal">{c.name}</span>
                      <span className="flex-none text-[13px] tabular-nums opacity-85">{c.count}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="hidden rounded-lg border border-borde bg-white p-5 xl:block">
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

          {/* Herramientas */}
          <section
            aria-label="Buscar y filtrar"
            className="flex min-w-0 flex-col gap-4 lg:col-start-1 lg:row-start-2 xl:col-start-2 xl:row-start-1"
          >
            {MODELOS_3D[slug] && <Visor3D modelo={MODELOS_3D[slug]} />}
            <div className="flex flex-wrap items-stretch gap-3">
              <div className="min-w-0 flex-[1_1_300px]">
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
                      reiniciarSeleccion();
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
                        reiniciarSeleccion();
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
                        reiniciarSeleccion();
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

          {/* En móvil la ficha y la tabla comparten contenedor para que la ficha se quede pegada
              arriba mientras se recorre la tabla; desde lg son celdas de la cuadrícula. */}
          <div className="min-w-0 lg:contents">
            {/* Ficha con el dibujo: siempre visible y de alto fijo (nada se mueve al cambiar de fila) */}
            <div className="sticky top-17.5 z-20 -mx-1 bg-marfil px-1 pt-1 pb-3 lg:top-24 lg:z-auto lg:bg-transparent lg:pt-0 lg:col-start-2 lg:row-span-2 lg:row-start-2 lg:mx-0 lg:self-start lg:px-0 lg:pb-0 xl:col-start-3 xl:row-span-2 xl:row-start-1">
              <div className="rounded-lg border border-borde bg-white p-3 shadow-[0_10px_28px_rgba(14,39,14,.12)] lg:max-h-[calc(100dvh-7.5rem)] lg:overflow-y-auto lg:p-5 lg:shadow-none">
                <div className="grid grid-cols-[132px_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[176px_minmax(0,1fr)] sm:gap-4 lg:block">
                  {/* En pantallas bajas el dibujo se achica para que el botón Cotizar siga a la vista. */}
                  <figure className="m-0 lg:mb-3 lg:[@media(max-height:760px)]:mx-auto lg:[@media(max-height:760px)]:max-w-60 lg:[@media(max-height:620px)]:max-w-44">
                    <BearingDiagram
                      d={dDib}
                      D={DDib}
                      B={BDib}
                      tipo={dibujo}
                      letras={letras}
                      resaltada={resaltada}
                      animar={animar}
                      ariaLabel={ariaDibujo}
                    />
                  </figure>
                  <div className="min-w-0">
                    <div className="mb-1 flex min-w-0 items-center gap-2 sm:mb-2">
                      <span className="truncate font-display text-base leading-tight font-bold text-bosque sm:text-lg lg:text-2xl">
                        Ref. {refDibujo}
                      </span>
                      {dibujo === "chumacera" && (
                        <span className="flex-none rounded-full bg-musgo-claro px-2.5 py-0.5 text-[11px] font-bold tracking-[0.06em] text-bosque uppercase max-sm:hidden">
                          Chumacera
                        </span>
                      )}
                    </div>
                    <dl className="grid grid-cols-1 sm:grid-cols-3 sm:gap-1.5 lg:grid-cols-1 lg:gap-0.5">
                      {cotas.map((c) => (
                        <div
                          key={c.key}
                          {...resaltar(c.key)}
                          className="flex min-w-0 items-baseline gap-2 rounded-md py-0.5 sm:block sm:bg-marfil sm:px-2 sm:py-1.5 lg:flex lg:items-center lg:gap-3 lg:bg-transparent lg:py-1.5 lg:transition-colors lg:hover:bg-marfil"
                        >
                          <dt className="flex min-w-0 items-baseline gap-2 lg:flex-1">
                            <span className="font-display text-sm font-bold text-musgo lg:w-4 lg:flex-none lg:text-lg">
                              {c.letra}
                            </span>
                            <span className="hidden min-w-0 lg:block" title={c.ayuda}>
                              <span className="block text-sm font-semibold text-carbon">{c.nombre}</span>
                              {/* La ayuda solo cabe en pantallas altas sin que la ficha pierda el botón. */}
                              <span className="hidden text-xs text-grafito [@media(min-height:820px)]:block">
                                {c.ayuda}
                              </span>
                            </span>
                          </dt>
                          <dd className="m-0 truncate text-[13px] font-semibold text-carbon tabular-nums lg:flex-none lg:text-base">
                            {formato(valores[c.key], unidad)}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
                <a
                  href={waRef(refDibujo)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${cls.btnBase} ${cls.btnMoss} mt-3 min-h-12 w-full text-[15px] max-lg:hidden`}
                >
                  <WhatsAppIcon size={18} />
                  Cotizar {refDibujo}
                </a>
              </div>
            </div>

            {/* Tabla */}
            <section
              aria-labelledby="tabla-t"
              className="min-w-0 overflow-hidden rounded-lg border border-borde bg-white lg:col-start-1 lg:row-start-3 xl:col-start-2 xl:row-start-2"
            >
              <div className="border-b border-borde px-4 py-4 sm:px-5">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                  <h2 id="tabla-t" className="font-display text-xl font-semibold text-bosque">
                    Tabla de medidas
                  </h2>
                  <span aria-live="polite" className="text-sm text-grafito tabular-nums">
                    Mostrando {filtradas.length} de {refs.length} referencias
                  </span>
                </div>
                <p className="mt-3 rounded-md bg-marfil px-3.5 py-2.5 text-sm leading-normal text-carbon">
                  ¿La referencia está borrosa? Haz clic en Cotizar y te ayudamos.
                </p>
                <p className="mt-2 text-xs leading-normal text-grafito">
                  Pasa el cursor o toca una referencia para verla en el dibujo.
                  {dibujo === "chumacera" && " En chumaceras, L es el largo total de la base."}
                </p>
              </div>

              {filtradas.length > 0 ? (
                <div className="relative overflow-x-auto">
                  <table className="w-full min-w-120 border-collapse tabular-nums">
                    <thead>
                      <tr className="bg-marfil text-left">
                        <th
                          scope="col"
                          className="px-3 py-3 text-xs font-semibold tracking-[0.12em] text-grafito uppercase sm:px-5"
                        >
                          Referencia
                        </th>
                        {cotas.map((c) => (
                          <th
                            key={c.key}
                            scope="col"
                            {...resaltar(c.key)}
                            className="px-2.5 py-3 text-xs font-semibold tracking-[0.12em] text-grafito uppercase"
                          >
                            {/* La letra va sin mayúsculas forzadas: d y D son medidas distintas. */}
                            <span className="font-display text-sm font-bold text-musgo normal-case">
                              {c.letra}
                            </span>{" "}
                            · {c.corto}
                          </th>
                        ))}
                        {/* En móvil la columna Cotizar queda fija a la derecha mientras la tabla se desplaza. */}
                        <th
                          scope="col"
                          className="px-3 py-3 text-right max-lg:sticky max-lg:right-0 max-lg:bg-marfil sm:px-5"
                        >
                          <span className="sr-only">Cotizar</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody onMouseLeave={() => setHover(null)}>
                      {filtradas.map((r, i) => {
                        const visible = r[0] === refDibujo;
                        return (
                          <tr
                            key={`${r[0]}-${i}`}
                            onMouseEnter={() => setHover(r[0])}
                            onClick={() => setFijada(r[0])}
                            className={`cursor-pointer border-t border-[#EEEBE3] transition-colors ${
                              visible ? "bg-musgo-tenue" : i % 2 ? "bg-[#FAF9F5]" : "bg-white"
                            }`}
                          >
                            <th scope="row" className="px-3 py-1.5 text-left sm:px-4">
                              <button
                                type="button"
                                onClick={() => setFijada(r[0])}
                                onFocus={() => setFijada(r[0])}
                                aria-label={`Ver la referencia ${r[0]} en el dibujo`}
                                className="cursor-pointer py-1 font-display text-lg font-bold whitespace-nowrap text-bosque"
                              >
                                {r[0]}
                              </button>
                            </th>
                            <td className="px-2.5 py-1.5 text-[15px] whitespace-nowrap text-carbon">{formato(r[1], unidad)}</td>
                            <td className="px-2.5 py-1.5 text-[15px] whitespace-nowrap text-carbon">{formato(r[2], unidad)}</td>
                            <td className="px-2.5 py-1.5 text-[15px] whitespace-nowrap text-carbon">{formato(r[3], unidad)}</td>
                            <td className="bg-inherit px-3 py-1.5 text-right max-lg:sticky max-lg:right-0 max-lg:shadow-[-10px_0_12px_-10px_rgba(14,39,14,.25)] sm:px-4">
                              <a
                                href={waRef(r[0])}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                aria-label={`Cotizar referencia ${r[0]} por WhatsApp`}
                                className={`${cls.btnBase} ${cls.btnMoss} min-h-10 min-w-10 gap-1.5 px-2.5 text-sm whitespace-nowrap`}
                              >
                                <WhatsAppIcon size={16} />
                                {/* En pantallas pequeñas solo el ícono, para que se vean las medidas. */}
                                <span className="max-sm:sr-only">Cotizar</span>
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
                    className={`${cls.btnBase} ${cls.btnMoss} min-h-12 px-5 text-[15px]`}
                  >
                    <WhatsAppIcon size={18} />
                    Preguntar por WhatsApp
                  </a>
                </div>
              )}
              <p className="border-t border-borde px-4 py-3 text-[13px] leading-[1.6] text-grafito sm:px-5">
                Medidas nominales de referencia. Confirma disponibilidad, marca y precio al cotizar.
                {unidad === "in" && " Pulgadas aproximadas al 1/32″ más cercano."}
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
