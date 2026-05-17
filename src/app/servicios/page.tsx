import type { Metadata } from "next";
import ServiciosPage from "@/components/pages/ServiciosPage";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Branding, redes sociales, trafficker, páginas web, e-commerce y contenido visual. Seis disciplinas que se cruzan en Surreal Agencia Creativa.",
};

export default function Servicios() {
  return <ServiciosPage />;
}
