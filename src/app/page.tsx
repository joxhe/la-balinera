import { Hero } from "@/components/Hero";
import { Marcas } from "@/components/Marcas";
import { DestacadosCarousel } from "@/components/DestacadosCarousel";
import { Sectores } from "@/components/Sectores";
import { Productos } from "@/components/Productos";
import { ComoCotizar } from "@/components/ComoCotizar";
import { Nosotros } from "@/components/Nosotros";
import { Valores } from "@/components/Valores";
import { Sedes } from "@/components/Sedes";
import { Faq } from "@/components/Faq";
import { Contacto } from "@/components/Contacto";

export default function Home() {
  return (
    <>
      <Hero />
      <Marcas />
      <DestacadosCarousel />
      <Sectores />
      <Productos />
      <ComoCotizar />
      <Nosotros />
      <Valores />
      <Sedes />
      <Faq />
      <Contacto />
    </>
  );
}
