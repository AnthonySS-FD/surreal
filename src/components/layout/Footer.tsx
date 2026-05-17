"use client";
import Link from "next/link";
import SurrealLogo from "@/components/ui/SurrealLogo";
import LenguaMark from "@/components/ui/LenguaMark";
import { Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-surreal-dark text-surreal-beige overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-surreal-orange/60 to-transparent" />

      {/* Lengua decorativa */}
      <div className="absolute top-12 right-10 opacity-70 pointer-events-none hidden md:block">
        <LenguaMark size={100} rotate variant="stamp" />
      </div>

      <div className="mx-auto max-w-[1600px] px-6 md:px-12 pt-24 pb-10">
        <div className="grid md:grid-cols-12 gap-10 md:gap-6 mb-20">
          <div className="md:col-span-6">
            {/* Logo oficial — variante naranja sobre fondo oscuro */}
            <SurrealLogo size="lg" variant="orange" />
            <p className="mt-8 max-w-md text-2xl md:text-3xl font-light leading-snug italic text-white">
              &ldquo;La creatividad debe sentirse antes de explicarse.&rdquo;
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-mono uppercase text-xs tracking-[0.3em] text-surreal-orange mb-5">
              Navegación
            </h4>
            <ul className="space-y-2.5">
              {[
                { l: "Inicio", h: "/" },
                { l: "Manifiesto", h: "/#manifesto" },
                { l: "Servicios", h: "/servicios" },
                { l: "Proceso", h: "/#process" },
                { l: "Trabajos", h: "/trabajos" },
                { l: "Contacto", h: "/contacto" },
              ].map((i) => (
                <li key={i.h}>
                  <Link
                    href={i.h}
                    className="text-surreal-beige/80 hover:text-surreal-orange transition-colors"
                  >
                    {i.l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-mono uppercase text-xs tracking-[0.3em] text-surreal-orange mb-5">
              Conecta
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="mailto:asaavedra@gexus.pro"
                  className="text-surreal-beige/80 hover:text-surreal-orange transition-colors break-all"
                >
                  asaavedra@gexus.pro
                </a>
              </li>
              <li>
                <a
                  href="tel:+51980958122"
                  className="text-surreal-beige/80 hover:text-surreal-orange transition-colors"
                >
                  +51 980 958 122
                </a>
              </li>
              <li className="text-surreal-beige/60 text-sm pt-1">
                Av. Paseo de la República 1936
                <br />
                Lince, Lima — Perú
              </li>
            </ul>
            <div className="flex gap-3 mt-6">
              {[
                { Icon: Instagram, href: "#" },
                { Icon: Linkedin, href: "#" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  aria-label="social"
                  className="w-11 h-11 rounded-full border border-surreal-beige/20 flex items-center justify-center hover:border-surreal-orange hover:text-surreal-orange hover:-translate-y-1 transition-all duration-500"
                >
                  <Icon size={16} strokeWidth={1.5} />
                </a>
              ))}
              {/* Behance icon as text since lucide doesn't ship one */}
              <a
                href="#"
                aria-label="Behance"
                className="w-11 h-11 rounded-full border border-surreal-beige/20 flex items-center justify-center text-xs font-bold hover:border-surreal-orange hover:text-surreal-orange hover:-translate-y-1 transition-all duration-500"
              >
                Bē
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-10 border-t border-surreal-beige/10">
          <p className="font-mono text-xs tracking-wider uppercase text-surreal-beige/50">
            © 2025 Surreal Agencia Creativa. Todos los derechos reservados.
          </p>
          <p className="font-mono text-xs tracking-wider uppercase text-surreal-beige/40">
            Built with intention · Lima / Mundo
          </p>
        </div>
      </div>

      {/* Watermark inferior */}
      <div className="select-none pointer-events-none -mb-[6vw] overflow-hidden">
        <p className="font-poppins font-black text-[18vw] leading-[0.85] text-surreal-orange/[0.06] tracking-tighter text-center whitespace-nowrap">
          SURREAL
        </p>
      </div>
    </footer>
  );
}
