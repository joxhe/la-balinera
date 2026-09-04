// Datos y copy del sitio. Editar aquí no requiere tocar los componentes.
// Sincronizado con el proyecto de Claude Design "La Balinera Landing.dc.html".

export const WA_NUMBER = "573015730373";
export const WA_DISPLAY = "301 573 0373";
// El almacén dejó el fijo y ahora atiende por celular — mismo número que WhatsApp.
export const PHONE_DISPLAY = WA_DISPLAY;
export const PHONE_TEL = `+${WA_NUMBER}`;
export const EMAIL = "labalinera1960@gmail.com";
export const INSTAGRAM_HANDLE = "@la_balinera";
export const INSTAGRAM_URL = "https://instagram.com/la_balinera";
export const FACEBOOK_URL =
  "https://www.facebook.com/p/Almac%C3%A9n-La-Balinera-100054351138352/";
export const LOGO_SRC = "/images/logo.jpg";
export const HORARIO_SEMANA = "Lun-Vie: 7:30 a.m. - 5:30 p.m.";
export const HORARIO_SABADO = "Sáb: 8:00 a.m. - 3:00 p.m.";

export function waLink(message?: string) {
  const base = `https://wa.me/${WA_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const WA_GENERAL = waLink("Hola, quiero cotizar un repuesto:");

export type Sede = {
  id: "sede-1" | "sede-2";
  name: string;
  address: string;
  reference: string;
  city: string;
  mapQuery: string;
};

export const sedes: Sede[] = [
  {
    id: "sede-1",
    name: "Sede 1",
    address: "Calle 28 No. 19-60, Local 1",
    reference: "Avenida Luis Carlos Galán",
    city: "Sincelejo, Sucre",
    mapQuery: "Calle 28 #19-60, Sincelejo, Sucre, Colombia",
  },
  {
    id: "sede-2",
    name: "Sede 2",
    address: "Calle 25 No. 18-53",
    reference: "Al lado del Sandra",
    city: "Sincelejo, Sucre",
    mapQuery: "Calle 25 #18-53, Sincelejo, Sucre, Colombia",
  },
];

export function mapEmbedSrc(query: string) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=16&output=embed`;
}

export function directionsLink(query: string) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}

export function sedeWaLink(sede: Sede) {
  return waLink(`Hola, escribo por la ${sede.name} (${sede.address}). Necesito cotizar:`);
}

export type Sector = {
  slug: string;
  name: string;
  desc: string;
  image: string;
};

// Fotos de stock (Unsplash License — uso comercial libre, sin atribución requerida)
// representando cada sector, no productos del catálogo.
export const sectores: Sector[] = [
  {
    slug: "industrial",
    name: "Industrial",
    desc: "Rodamientos y chumaceras para plantas, molinos y líneas de producción.",
    image: "/images/sectores/industrial.jpg",
  },
  {
    slug: "agricola",
    name: "Agrícola",
    desc: "Repuestos para tractores, implementos y maquinaria de finca.",
    image: "/images/sectores/agricola.jpg",
  },
  {
    slug: "automotriz",
    name: "Automotriz",
    desc: "Balineras DAC, de embrague, dirección y aire acondicionado.",
    image: "/images/sectores/automotriz.jpg",
  },
  {
    slug: "motocicletas",
    name: "Motocicletas",
    desc: "Rodamientos de rueda, dirección, de motor y de caja.",
    image: "/images/sectores/motocicletas.jpg",
  },
];

export function sectorWaLink(name: string) {
  return waLink(`Hola, soy del sector ${name.toLowerCase()}. Necesito cotizar:`);
}

export type Medida = {
  ref: string;
  d: string;
  dIn: string;
  D: string;
  DIn: string;
  B: string;
  BIn: string;
  /** "d × D × B mm · d" × D" × B"" — usado en el buscador del hero */
  combined: string;
};

function mm(n: number) {
  return `${n} mm`;
}

function inch(n: number) {
  return `${(n / 25.4).toFixed(2)}"`;
}

function mkMedida(ref: string, d: number, D: number, B: number): Medida {
  return {
    ref,
    d: mm(d),
    dIn: inch(d),
    D: mm(D),
    DIn: inch(D),
    B: mm(B),
    BIn: inch(B),
    combined: `${d} × ${D} × ${B} mm  ·  ${inch(d)} × ${inch(D)} × ${inch(B)}`,
  };
}

export type ProductoCategoria = {
  slug: string;
  name: string;
  sub: string;
  tipo: string;
  image: string;
  /** CSS object-position, para fotos donde la pieza no queda centrada en el cuadro */
  imagePosition?: string;
  /** true = todavía no hay foto real; se muestra un placeholder en vez de <Image> */
  imagePending?: boolean;
  medidas: Medida[];
};

type CatalogoEntry = {
  id: string;
  name: string;
  tipo: string;
  refs: [string, number, number, number][];
};

const catalogo: CatalogoEntry[] = [
  {
    id: "rigido",
    name: "Rodamiento rígido de bolas",
    tipo: "Industrial",
    refs: [
      ["6000", 10, 26, 8],
      ["6203", 17, 40, 12],
      ["6205", 25, 52, 15],
      ["6305", 25, 62, 17],
      ["6308", 40, 90, 23],
    ],
  },
  {
    id: "axial",
    name: "Rodamiento axial de bolas",
    tipo: "Industrial",
    refs: [
      ["51100", 10, 24, 9],
      ["51105", 25, 42, 11],
      ["51108", 40, 60, 13],
      ["51203", 17, 35, 12],
    ],
  },
  {
    id: "conico",
    name: "Rodamiento de rodillos cónicos",
    tipo: "Automotriz",
    refs: [
      ["30204", 20, 47, 15.25],
      ["30206", 30, 62, 17.25],
      ["32208", 40, 80, 24.75],
      ["LM11949/10", 19.05, 45.24, 15.49],
    ],
  },
  {
    id: "agujas",
    name: "Rodamientos de agujas",
    tipo: "Motocicletas",
    refs: [
      ["HK0810", 8, 12, 10],
      ["HK1512", 15, 21, 12],
      ["NK20/16", 20, 28, 16],
      ["K15x19x13", 15, 19, 13],
    ],
  },
  {
    id: "dac",
    name: "Balineras DAC (ruedas de carro)",
    tipo: "Automotriz",
    refs: [
      ["DAC25520037", 25, 52, 37],
      ["DAC30600037", 30, 60, 37],
      ["DAC34640037", 34, 64, 37],
      ["DAC38740036", 38, 74, 36],
    ],
  },
  {
    id: "direccion",
    name: "Balineras de dirección",
    tipo: "Motocicletas",
    refs: [
      ["48548/10", 34.9, 50.8, 14.2],
      ["30203", 17, 40, 13.25],
      ["320/28", 28, 52, 16],
    ],
  },
  {
    id: "embrague",
    name: "Balineras de embrague",
    tipo: "Automotriz",
    refs: [
      ["CT52", 52, 89, 42],
      ["VKC2129", 42, 76, 40],
      ["RCT356SA", 35, 68, 44],
    ],
  },
  {
    id: "aire",
    name: "Rodamiento para aire acondicionado automotriz",
    tipo: "Automotriz",
    refs: [
      ["30BD40", 30, 55, 23],
      ["35BD5220", 35, 52, 20],
      ["40BGS39", 40, 62, 24],
    ],
  },
  {
    id: "chumaceras",
    name: "Chumaceras",
    tipo: "Agrícola",
    refs: [
      ["UCP204", 20, 127, 33.3],
      ["UCP205", 25, 140, 34.1],
      ["UCF206", 30, 148, 38.1],
      ["UCFL208", 40, 175, 43.7],
    ],
  },
  {
    id: "crucetas",
    name: "Crucetas",
    tipo: "Automotriz",
    refs: [
      ["GUM-71", 27, 81.7, 27],
      ["5-153X", 30.16, 92, 30.16],
      ["GUIS-64", 25, 63.8, 25],
    ],
  },
  {
    id: "sellos",
    name: "Sellos mecánicos",
    tipo: "Industrial",
    refs: [
      ["TC 25x47x7", 25, 47, 7],
      ["TC 35x62x10", 35, 62, 10],
      ["TC 50x72x8", 50, 72, 8],
    ],
  },
];

// Piezas y consumibles sin medidas en mm/pulgadas — se cotizan por referencia o foto,
// igual que antes funcionaban los "Complementos" (sin tabla de medidas).
const otrosProductos: ProductoCategoria[] = [
  {
    slug: "lineales",
    name: "Rodamientos lineales",
    sub: "Varias medidas disponibles",
    tipo: "Industrial",
    image: "/images/productos/lineales.jpg",
    medidas: [],
  },
  {
    slug: "cubos-rueda",
    name: "Cubos de rueda (bocines)",
    sub: "Varias referencias automotrices",
    tipo: "Automotriz",
    image: "/images/productos/cubos-rueda.jpg",
    medidas: [],
  },
  {
    slug: "rodillos-cilindricos",
    name: "Rodamientos de rodillos cilíndricos",
    sub: "Varias medidas disponibles",
    tipo: "Industrial",
    image: "/images/productos/rodillos-cilindricos.jpg",
    medidas: [],
  },
  {
    slug: "seguidores-leva",
    name: "Seguidores de levas",
    sub: "Con tornillo excéntrico y fijo",
    tipo: "Industrial",
    image: "/images/productos/seguidores-leva.jpg",
    medidas: [],
  },
  {
    slug: "anillos-retencion",
    name: "Anillos de retención",
    sub: "Pines internos y externos, varias medidas",
    tipo: "Industrial",
    image: "/images/productos/anillos-retencion.jpg",
    imagePosition: "center 70%",
    medidas: [],
  },
  {
    slug: "insercion",
    name: "Rodamientos de inserción",
    sub: "Con collarín de fijación",
    tipo: "Agrícola",
    image: "/images/productos/insercion.jpg",
    medidas: [],
  },
  {
    slug: "orings",
    name: "O-rings",
    sub: "Varias medidas disponibles",
    tipo: "Industrial",
    image: "/images/productos/orings.jpg",
    imagePosition: "center 68%",
    medidas: [],
  },
  {
    slug: "grasa-superkote",
    name: "Grasa Super Kote",
    sub: "Tubo 114 g · potes 330 g y 454 g",
    tipo: "Industrial",
    image: "/images/productos/grasa-superkote.jpg",
    medidas: [],
  },
  {
    slug: "grasa-beg",
    name: "Grasa BEG",
    sub: "Presentaciones de 1 lb y 5 lb",
    tipo: "Industrial",
    image: "/images/productos/grasa-beg.jpg",
    medidas: [],
  },
  {
    slug: "extractores",
    name: "Extractores de balineras",
    sub: "Varios tamaños",
    tipo: "Industrial",
    image: "/images/productos/extractores.jpg",
    medidas: [],
  },
  {
    slug: "silicona-reinz",
    name: "Silicona Victor Reinz",
    sub: "Sellante universal Reinzosil",
    tipo: "Automotriz",
    image: "/images/productos/silicona-reinz.jpg",
    medidas: [],
  },
  {
    slug: "refrigerante",
    name: "Líquido refrigerante",
    sub: "BEGTONE · 0,946 litros",
    tipo: "Automotriz",
    image: "/images/productos/refrigerante.jpg",
    medidas: [],
  },
  {
    slug: "liquido-frenos",
    name: "Líquido para frenos BEG",
    sub: "DOT 3 · 240 cm³",
    tipo: "Automotriz",
    image: "/images/productos/liquido-frenos.jpg",
    medidas: [],
  },
  {
    slug: "lubricante-multiusos",
    name: "Lubricante multiusos",
    sub: "UNI-80 · aerosol 400 ml",
    tipo: "Industrial",
    image: "/images/productos/lubricante-multiusos.jpg",
    medidas: [],
  },
  {
    slug: "limpiador-contactos",
    name: "Limpiador de contactos",
    sub: "Eléctricos multiusos · 200 ml",
    tipo: "Industrial",
    image: "/images/productos/limpiador-contactos.jpg",
    medidas: [],
  },
  {
    slug: "balines",
    name: "Balines - esferas sueltas",
    sub: "Varias medidas y jaulas",
    tipo: "Industrial",
    image: "/images/productos/balines.jpg",
    medidas: [],
  },
  {
    slug: "retenedores-aceite",
    name: "Retenedores de aceite",
    sub: "Sellos, varias medidas",
    tipo: "Industrial",
    image: "/images/productos/retenedores-aceite.jpg",
    medidas: [],
  },
  {
    slug: "bicicletas",
    name: "Rodamientos para bicicleta",
    sub: "Varias medidas disponibles",
    tipo: "Bicicletas",
    image: "/images/productos/bicicletas.jpg",
    medidas: [],
  },
];

// Categorías sin botón de medidas aunque tengan refs cargadas en el catálogo interno.
const sinMedidas = new Set(["embrague"]);

export const productos: ProductoCategoria[] = [
  ...catalogo.map((c) => ({
    slug: c.id,
    name: c.name,
    sub: sinMedidas.has(c.id)
      ? "Varias referencias disponibles"
      : `${c.refs.length} referencias en catálogo`,
    tipo: c.tipo,
    image: `/images/productos/${c.id}.jpg`,
    medidas: sinMedidas.has(c.id)
      ? []
      : c.refs.map(([ref, d, D, B]) => mkMedida(ref, d, D, B)),
  })),
  ...otrosProductos,
];

export const tiposFiltro = [
  "Todos",
  "Industrial",
  "Agrícola",
  "Automotriz",
  "Motocicletas",
  "Bicicletas",
] as const;

const destacadosSlugs = ["rigido", "dac", "chumaceras", "conico"];

export const destacados = destacadosSlugs.map((slug) => {
  const p = productos.find((x) => x.slug === slug)!;
  return { slug: p.slug, tipo: p.tipo, name: p.name, image: p.image };
});

export type Paso = { n: number; title: string; desc: string };

export const pasos: Paso[] = [
  {
    n: 1,
    title: "Envía la referencia o una foto",
    desc: "Mándanos por WhatsApp el número de la pieza o una foto clara del rodamiento.",
  },
  {
    n: 2,
    title: "Confirmamos disponibilidad y precio",
    desc: "Te respondemos el mismo día con existencias, precio y alternativas equivalentes.",
  },
  {
    n: 3,
    title: "Recoges o despachamos",
    desc: "Pasas por cualquiera de nuestras dos sedes o coordinamos el envío a tu municipio.",
  },
];

export type Valor = { name: string; desc: string };

export const valores: Valor[] = [
  { name: "Responsabilidad", desc: "Cumplimos nuestros compromisos con ética y transparencia." },
  { name: "Calidad", desc: "Productos de marcas reconocidas y de altos estándares a nivel mundial." },
  { name: "Confiabilidad", desc: "Confianza a través de nuestra experiencia, procesos y cumplimiento." },
  { name: "Compromiso", desc: "Trabajamos con pasión por el crecimiento de nuestros clientes y aliados." },
  { name: "Trabajo en equipo", desc: "Creemos en una cultura colaborativa para lograr objetivos comunes." },
];

// Marcas confirmadas por foto del aviso físico del almacén (2026-08-07).
// Logo real cuando se pudo descargar un asset oficial confiable; si no, wordmark de texto.
export type Marca = {
  name: string;
  src?: string;
  width?: number;
  height?: number;
  /** Recorta solo la parte superior de la imagen (para logos con texto extra debajo) */
  cropTop?: boolean;
  /** Ancho del recuadro en px, para logos combinados (dos marcas en una imagen) que necesitan más espacio */
  boxWidth?: number;
};

export const marcas: Marca[] = [
  { name: "SKF", src: "/images/marcas/skf.svg", width: 352, height: 82 },
  { name: "Timken", src: "/images/marcas/timken.svg", width: 487, height: 104 },
  { name: "NTN", src: "/images/marcas/ntn.png", width: 500, height: 181 },
  {
    name: "JTEKT | Koyo",
    src: "/images/marcas/jtekt-koyo.png",
    width: 496,
    height: 114,
    boxWidth: 168,
  },
  { name: "MOOG", src: "/images/marcas/moog.png", width: 824, height: 180 },
  { name: "FAG", src: "/images/marcas/fag.jpeg", width: 729, height: 462 },
  { name: "BEG", src: "/images/marcas/beg.png", width: 511, height: 196 },
  { name: "ISB", src: "/images/marcas/ISB_logo.jpg", width: 225, height: 225 },
  { name: "PFI", src: "/images/marcas/pfi_logo.png", width: 386, height: 131 },
  { name: "Spicer", src: "/images/marcas/spicer_logo.webp", width: 500, height: 276 },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "¿Hacen envíos a otros municipios?",
    a: "Sí. Despachamos a Sucre, Córdoba, Bolívar y Magdalena. Coordinamos la transportadora por WhatsApp según el destino y el peso del pedido.",
  },
  {
    q: "¿Venden al por mayor?",
    a: "Sí, manejamos distribución minorista y mayorista. Escríbenos con el listado de referencias y cantidades para darte precio por volumen.",
  },
  {
    q: "¿Cómo sé qué rodamiento necesito?",
    a: "Mándanos el número grabado en la pieza o una foto por WhatsApp. Si no se alcanza a leer, puedes traerla al almacén y la identificamos en mostrador.",
  },
  {
    q: "¿Qué medios de pago aceptan?",
    a: "Efectivo, transferencia y datáfono en el almacén. Para pedidos con despacho confirmamos el medio de pago al cotizar.",
  },
  {
    q: "¿Manejan garantía?",
    a: "Trabajamos marcas reconocidas y de alto estándar. Ante un defecto de fábrica te acompañamos con el proceso de garantía del fabricante.",
  },
  {
    q: "¿Puedo llevar la pieza dañada al almacén?",
    a: "Claro. Es la forma más rápida y segura de encontrar el repuesto exacto: la medimos y comparamos con la referencia en stock.",
  },
];

export type SearchResult = {
  ref: string;
  cat: string;
  medida: string;
  wa: string;
};

const searchIndex: SearchResult[] = productos.flatMap((p) =>
  p.medidas.map((m) => ({
    ref: m.ref,
    cat: p.name,
    medida: m.combined,
    wa: waLink(`Hola, necesito cotizar la referencia ${m.ref} (${p.name})`),
  }))
);

export function searchReferencias(query: string): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  return searchIndex
    .filter((r) => r.ref.toLowerCase().includes(q) || r.cat.toLowerCase().includes(q))
    .slice(0, 6);
}
