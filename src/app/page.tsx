import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { DestacadosCarousel } from "@/components/DestacadosCarousel";
import { Sectores } from "@/components/Sectores";
import { Productos } from "@/components/Productos";
import { ComoCotizar } from "@/components/ComoCotizar";
import { Nosotros } from "@/components/Nosotros";
import { Marcas } from "@/components/Marcas";
import { Sedes } from "@/components/Sedes";
import { Faq } from "@/components/Faq";
import { Contacto } from "@/components/Contacto";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { SedeProvider } from "@/lib/sede-context";

export default function Home() {
  return (
    <SedeProvider>
      <div className="w-full overflow-x-hidden bg-white">
        <Header />
        <Hero />
        <DestacadosCarousel />
        <Sectores />
        <Productos />
        <ComoCotizar />
        <Nosotros />
        <Marcas />
        <Sedes />
        <Faq />
        <Contacto />
        <Footer />
        <FloatingActions />
      </div>
    </SedeProvider>
  );
}
