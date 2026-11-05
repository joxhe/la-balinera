import { redirect } from "next/navigation";
import { categoriasMedidas, medidasHref } from "@/lib/site-data";

// /medidas abre la primera categoría del catálogo técnico.
export default function MedidasIndex() {
  redirect(medidasHref(categoriasMedidas[0].slug));
}
