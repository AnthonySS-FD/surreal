import type { Metadata } from "next";
import ContactoPage from "@/components/pages/ContactoPage";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Conversemos. Surreal Agencia Creativa responde en menos de 24 horas. Email, WhatsApp y formulario directo.",
};

export default function Contacto() {
  return <ContactoPage />;
}
