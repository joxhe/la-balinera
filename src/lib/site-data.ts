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
// Logos del brand book (bek agency). El de color va sobre fondos claros; el blanco sobre verde o carbón.
export const LOGO_SRC = "/images/brand/logo-color.png";
export const LOGO_WHITE_SRC = "/images/brand/logo-white.png";
export const ISOLOGO_WHITE_SRC = "/images/brand/isologo-white.png";
export const LOGO_SIZE = { width: 900, height: 300 };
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

/**
 * Milímetros a pulgadas en fracción, como se mide en taller: redondeado al 1/32″ más
 * cercano y simplificado (25 mm → 31/32″, 30 mm → 1 3/16″, 52 mm → 2 1/16″).
 */
export function pulgadas(milimetros: number): string {
  const treintaidosavos = Math.round((milimetros / 25.4) * 32);
  const enteros = Math.floor(treintaidosavos / 32);
  let num = treintaidosavos % 32;
  let den = 32;
  while (num > 0 && num % 2 === 0) {
    num /= 2;
    den /= 2;
  }
  if (num === 0) return `${enteros}″`;
  return enteros > 0 ? `${enteros} ${num}/${den}″` : `${num}/${den}″`;
}

function inch(n: number) {
  return pulgadas(n);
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
      ["603", 3, 9, 5],
      ["604", 4, 12, 4],
      ["605", 5, 14, 5],
      ["606", 6, 17, 6],
      ["607", 7, 19, 6],
      ["608", 8, 22, 7],
      ["609", 9, 24, 7],
      ["623", 3, 10, 4],
      ["624", 4, 13, 5],
      ["625", 5, 16, 5],
      ["626", 6, 19, 6],
      ["627", 7, 22, 7],
      ["628", 8, 24, 8],
      ["629", 9, 26, 8],
      ["633", 3, 13, 5],
      ["634", 4, 16, 5],
      ["635", 5, 19, 6],
      ["636", 6, 22, 7],
      ["637", 7, 26, 9],
      ["638", 8, 28, 9],
      ["639", 9, 30, 10],
      ["683", 3, 7, 3],
      ["684", 4, 9, 4],
      ["685", 5, 11, 5],
      ["686", 6, 13, 5],
      ["687", 7, 14, 5],
      ["688", 8, 16, 5],
      ["689", 9, 17, 5],
      ["693", 3, 8, 4],
      ["694", 4, 11, 4],
      ["695", 5, 13, 4],
      ["696", 6, 15, 5],
      ["697", 7, 17, 5],
      ["698", 8, 19, 6],
      ["699", 9, 20, 6],
      ["6000", 10, 26, 8],
      ["6001", 12, 28, 8],
      ["6002", 15, 32, 9],
      ["6003", 17, 35, 10],
      ["6004", 20, 42, 12],
      ["6005", 25, 47, 12],
      ["6006", 30, 55, 13],
      ["6007", 35, 62, 14],
      ["6008", 40, 68, 15],
      ["6009", 45, 75, 16],
      ["6010", 50, 80, 16],
      ["6011", 55, 90, 18],
      ["6012", 60, 95, 18],
      ["6013", 65, 100, 18],
      ["6014", 70, 110, 20],
      ["6015", 75, 115, 20],
      ["6016", 80, 125, 22],
      ["6017", 85, 130, 22],
      ["6018", 90, 140, 24],
      ["6019", 95, 145, 24],
      ["6020", 100, 150, 24],
      ["6200", 10, 30, 9],
      ["6201", 12, 32, 10],
      ["6202", 15, 35, 11],
      ["6203", 17, 40, 12],
      ["6204", 20, 47, 14],
      ["6205", 25, 52, 15],
      ["6206", 30, 62, 16],
      ["6207", 35, 72, 17],
      ["6208", 40, 80, 15],
      ["6209", 45, 85, 19],
      ["6210", 50, 90, 20],
      ["6211", 55, 100, 21],
      ["6212", 60, 110, 22],
      ["6213", 65, 120, 23],
      ["6214", 70, 125, 24],
      ["6215", 75, 130, 25],
      ["6216", 80, 140, 26],
      ["6217", 85, 150, 28],
      ["6218", 90, 160, 30],
      ["6219", 95, 170, 32],
      ["6220", 100, 180, 34],
      ["6300", 10, 35, 11],
      ["6301", 12, 37, 12],
      ["6302", 15, 42, 13],
      ["6303", 17, 47, 14],
      ["6304", 20, 52, 15],
      ["6305", 25, 62, 17],
      ["6306", 30, 72, 19],
      ["6307", 35, 80, 21],
      ["6308", 40, 90, 23],
      ["6309", 45, 100, 25],
      ["6310", 50, 110, 27],
      ["6311", 55, 120, 29],
      ["6312", 60, 130, 31],
      ["6313", 65, 140, 33],
      ["6314", 70, 150, 35],
      ["6315", 75, 160, 37],
      ["6316", 80, 170, 39],
      ["6317", 85, 180, 41],
      ["6318", 90, 190, 43],
      ["6800", 10, 19, 5],
      ["6801", 12, 21, 5],
      ["6802", 15, 24, 5],
      ["6803", 17, 26, 5],
      ["6804", 20, 32, 7],
      ["6805", 25, 37, 7],
      ["6806", 30, 42, 7],
      ["6807", 35, 47, 7],
      ["6808", 40, 52, 7],
      ["6809", 45, 58, 7],
      ["6810", 50, 65, 7],
      ["6900", 10, 22, 6],
      ["6901", 12, 24, 6],
      ["6902", 15, 28, 7],
      ["6903", 17, 30, 7],
      ["6904", 20, 37, 9],
      ["6905", 25, 42, 9],
      ["6906", 30, 47, 9],
      ["6907", 35, 55, 10],
      ["6908", 40, 62, 12],
      ["6909", 45, 68, 12],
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
      ["30202", 12, 35, 11.75],
      ["30302", 12, 42, 14.25],
      ["30203", 17, 40, 13.25],
      ["32203", 17, 40, 17.25],
      ["30303", 17, 47, 15.25],
      ["32303", 17, 47, 20.25],
      ["32004", 20, 42, 15],
      ["30204", 20, 47, 15.25],
      ["32204", 20, 47, 19.25],
      ["32304", 20, 52, 22.25],
      ["320/22", 22, 44, 15],
      ["32005", 25, 47, 15],
      ["33005", 25, 47, 17],
      ["30205", 25, 52, 16.25],
      ["32205", 25, 52, 19.25],
      ["33205", 25, 52, 22],
      ["30305", 25, 62, 18.25],
      ["32305", 25, 62, 25.25],
      ["320/28", 28, 52, 16],
      ["332/28", 28, 58, 24],
      ["32006", 30, 55, 17],
      ["33006", 30, 55, 20],
      ["30206", 30, 62, 17.25],
      ["32206", 30, 62, 21.25],
      ["33206", 30, 62, 25],
      ["30306", 30, 72, 20.75],
      ["32306", 30, 72, 28.75],
      ["32007", 35, 62, 18],
      ["33007", 35, 62, 21],
      ["30207", 35, 72, 18.25],
      ["32207", 35, 72, 24.25],
      ["33207", 35, 72, 28],
      ["30307", 35, 80, 22.75],
      ["32307", 35, 80, 32.75],
      ["32008", 40, 68, 19],
      ["33008", 40, 68, 22],
      ["33108", 40, 75, 26],
      ["30208", 40, 80, 19.75],
      ["32208", 40, 80, 24.75],
      ["33208", 40, 80, 32],
      ["30308", 40, 90, 25.25],
      ["30308C", 40, 90, 25.25],
      ["30308D", 40, 90, 25.25],
      ["32308C", 40, 90, 35.25],
      ["32009", 45, 75, 20],
      ["33009", 45, 75, 24],
      ["33109", 45, 80, 26],
      ["30209", 45, 85, 20.75],
      ["32209", 45, 85, 24.75],
      ["33209", 45, 85, 32],
      ["30309", 45, 100, 27.25],
      ["30309D", 45, 100, 27.25],
      ["32010", 50, 80, 20],
      ["33010", 50, 80, 24],
      ["33110", 50, 85, 26],
      ["30210", 50, 90, 21.75],
      ["32210", 50, 90, 24.75],
      ["33210", 50, 90, 32],
      ["30310", 50, 110, 29.25],
      ["30310D", 50, 110, 29.25],
      ["32310", 50, 110, 42.25],
      ["32011", 55, 90, 23],
      ["33011", 55, 90, 27],
      ["33111", 55, 95, 30],
      ["30211", 55, 100, 22.75],
      ["32211", 55, 100, 26.75],
      ["33211", 55, 100, 35],
      ["30311", 55, 120, 31.5],
      ["30311D", 55, 120, 31.5],
      ["32311", 55, 120, 45.5],
      ["32012", 60, 95, 23],
      ["33012", 60, 95, 27],
      ["33112", 60, 100, 30],
      ["30212", 60, 110, 23.75],
      ["32212", 60, 110, 29.75],
      ["33212", 60, 110, 38],
      ["30312", 60, 130, 33.5],
      ["30312D", 60, 130, 33.5],
      ["32312", 60, 130, 48.5],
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

// ---------- Catálogo técnico de medidas (/medidas/[slug]) ----------

export type Ref = [ref: string, d: number, D: number, B: number];

export type CategoriaMedidas = {
  slug: string;
  name: string;
  tipo: string;
  image: string;
  refs: Ref[];
  /** Serie que se muestra al entrar (solo categorías con series). */
  serieInicial: string;
};

const serieInicial: Record<string, string> = { rigido: "62xx", conico: "302xx" };

export const categoriasMedidas: CategoriaMedidas[] = catalogo
  .filter((c) => !sinMedidas.has(c.id))
  .map((c) => ({
    slug: c.id,
    name: c.name,
    tipo: c.tipo,
    image: `/images/productos/${c.id}.jpg`,
    refs: c.refs as Ref[],
    serieInicial: serieInicial[c.id] ?? "Todas",
  }));

/** Agrupa referencias por serie (solo rígidos y cónicos, que tienen muchas). */
export function serieDe(slug: string, ref: string): string | null {
  if (slug === "rigido") return ref.length === 3 ? "Miniatura" : `${ref.slice(0, 2)}xx`;
  if (slug === "conico") return ref.startsWith("33") ? "33xxx" : `${ref.slice(0, 3)}xx`;
  return null;
}

export function medidasHref(slug: string) {
  return `/medidas/${slug}`;
}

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
// Versiones recortadas y con fondo transparente en /images/marcas/web para que todas
// queden del mismo tamaño visual en la cuadrícula.
export type Marca = {
  name: string;
  src: string;
  width: number;
  height: number;
};

export const marcas: Marca[] = [
  { name: "SKF", src: "/images/marcas/web/skf.svg", width: 352, height: 82 },
  { name: "Timken", src: "/images/marcas/web/timken.svg", width: 487, height: 104 },
  { name: "NTN", src: "/images/marcas/web/ntn.png", width: 480, height: 174 },
  { name: "FAG", src: "/images/marcas/web/fag.png", width: 400, height: 186 },
  { name: "JTEKT Koyo", src: "/images/marcas/web/jtekt-koyo.png", width: 431, height: 75 },
  { name: "MOOG", src: "/images/marcas/web/moog.png", width: 480, height: 105 },
  { name: "Spicer", src: "/images/marcas/web/spicer.png", width: 446, height: 250 },
  { name: "BEG", src: "/images/marcas/web/beg.png", width: 380, height: 178 },
  { name: "ISB", src: "/images/marcas/web/isb.png", width: 192, height: 120 },
  { name: "PFI", src: "/images/marcas/web/pfi.png", width: 138, height: 95 },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "¿Hacen envíos a otros municipios?",
    a: "Sí. Hacemos envíos a toda Colombia. Coordinamos la transportadora por WhatsApp según el destino y el peso del pedido.",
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
    a: "Efectivo, transferencia, datáfono y Sistecrédito en el almacén. Para pedidos con despacho confirmamos el medio de pago al cotizar.",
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
