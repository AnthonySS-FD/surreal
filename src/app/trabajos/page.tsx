import type { Metadata } from "next";
import TrabajosPage from "@/components/pages/TrabajosPage";

export const metadata: Metadata = {
  title: "Trabajos",
  description:
    "Catálogo de proyectos de Surreal Agencia Creativa: identidad de marca, diseño editorial, estrategia creativa y contenido visual.",
};

export default function Trabajos() {
  return <TrabajosPage />;
}
