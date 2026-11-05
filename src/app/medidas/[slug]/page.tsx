import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categoriasMedidas, productos } from "@/lib/site-data";
import { CatalogoMedidas } from "@/components/catalogo/CatalogoMedidas";

// Solo existen las categorías con tabla de medidas; cualquier otra ruta da 404.
export const dynamicParams = false;

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return categoriasMedidas.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const cat = categoriasMedidas.find((c) => c.slug === slug);
  if (!cat) return {};
  const description = `${cat.refs.length} referencias de ${cat.name.toLowerCase()} con diámetro interior, diámetro exterior y ancho en milímetros y pulgadas. Cotiza por WhatsApp en Almacén La Balinera, Sincelejo.`;
  return {
    title: `Medidas de ${cat.name}`,
    description,
    alternates: { canonical: `/medidas/${cat.slug}` },
    openGraph: { title: `Medidas de ${cat.name} | Almacén La Balinera`, description },
  };
}

export default async function MedidasPage({ params }: Params) {
  const { slug } = await params;
  const categoria = categoriasMedidas.find((c) => c.slug === slug);
  if (!categoria) notFound();

  const categorias = categoriasMedidas.map((c) => ({
    slug: c.slug,
    name: c.name,
    count: c.refs.length,
  }));
  const lineasSinMedidas = productos.filter((p) => p.medidas.length === 0).length;

  return (
    <CatalogoMedidas
      key={slug}
      categoria={categoria}
      categorias={categorias}
      lineasSinMedidas={lineasSinMedidas}
    />
  );
}
