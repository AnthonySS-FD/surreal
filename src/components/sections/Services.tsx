"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  Sparkles,
  Smartphone,
  Target,
  Globe,
  ShoppingBag,
  Camera,
  ArrowUpRight,
} from "lucide-react";
import ScrambleText from "@/components/ui/ScrambleText";
import LenguaMark from "@/components/ui/LenguaMark";

type Service = {
  slug: string;
  n: string;
  Icon: typeof Sparkles;
  title: string;
  desc: string;
  tags: string[];
  highlight: string;
  image: string;
};

const services: Service[] = [
  {
    slug: "branding",
    n: "01",
    Icon: Sparkles,
    title: "Branding",
    desc: "Identidad de marca que se vuelve imposible de confundir. Naming, logotipo, sistema visual, manual y aplicaciones.",
    tags: ["Logo", "Sistema", "Naming", "Manual"],
    highlight: "Imposible de confundir",
    image:
      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "redes-sociales",
    n: "02",
    Icon: Smartphone,
    title: "Redes Sociales",
    desc: "Contenido pensado para detener el scroll. Estrategia, parrilla, dirección de arte y producción mes a mes.",
    tags: ["Instagram", "TikTok", "LinkedIn", "Reels"],
    highlight: "Detenemos el scroll",
    image:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "trafficker",
    n: "03",
    Icon: Target,
    title: "Trafficker · Performance",
    desc: "Campañas que pagan lo que prometen. Meta, Google y TikTok Ads con KPIs claros, dashboards en vivo y A/B real.",
    tags: ["Meta Ads", "Google", "TikTok", "Analytics"],
    highlight: "Resultados, no impresiones",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "webs",
    n: "04",
    Icon: Globe,
    title: "Páginas Web",
    desc: "Sitios diseñados como pieza editorial y desarrollados como producto. Next.js, animaciones, performance real.",
    tags: ["Next.js", "Diseño", "SEO", "Animación"],
    highlight: "Performance + arte",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "ecommerce",
    n: "05",
    Icon: ShoppingBag,
    title: "E-commerce",
    desc: "Tiendas que convierten. Shopify, WooCommerce o headless. Catálogo, checkout, integraciones y optimización.",
    tags: ["Shopify", "Woo", "Checkout", "CRO"],
    highlight: "Diseño que vende",
    image:
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "contenido-visual",
    n: "06",
    Icon: Camera,
    title: "Contenido Visual",
    desc: "Fotografía, video y motion. Dirección de arte que comunica sin necesitar palabras — con sello surrealista.",
    tags: ["Foto", "Video", "Motion", "Dirección"],
    highlight: "Sin necesitar palabras",
    image:
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Services() {
  const [titleInView, setTitleInView] = useState(false);

  return (
    <section
      id="services"
      className="relative py-28 md:py-40 overflow-hidden bg-surreal-navy"
    >
      {/* Watermark gigante */}
      <span
        aria-hidden
        className="absolute -bottom-10 -left-6 font-poppins font-black text-[24vw] leading-none tracking-tighter text-white/[0.025] select-none pointer-events-none whitespace-nowrap"
      >
        Hacemos
      </span>

      {/* Lengua decorativa flotante */}
      <div className="absolute top-24 right-6 md:right-16 opacity-70 pointer-events-none">
        <LenguaMark size={90} bobbing variant="stamp" />
      </div>
      <div className="absolute bottom-24 left-8 hidden md:block opacity-50 pointer-events-none rotate-12">
        <LenguaMark size={60} rotate variant="stamp" />
      </div>

      <div className="relative max-w-[1500px] mx-auto px-6 md:px-12">
        <motion.div
          onViewportEnter={() => setTitleInView(true)}
          viewport={{ once: true, amount: 0.4 }}
          className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end md:justify-between gap-10"
        >
          <div className="max-w-3xl">
            <p className="font-mono text-xs md:text-sm tracking-[0.5em] uppercase text-surreal-orange mb-5">
              · Servicios · 06 disciplinas ·
            </p>
            <ScrambleText
              as="h2"
              text="LO QUE HACEMOS"
              trigger={titleInView}
              speed={22}
              iterationsPerChar={3}
              className="font-poppins font-black text-5xl md:text-8xl tracking-tighter leading-[0.95] text-white"
            />
            <p className="mt-7 text-base md:text-lg text-surreal-beige/85 max-w-xl">
              Seis disciplinas que se cruzan, se contaminan y se potencian.
              No las vendemos por separado — son distintas formas de ejecutar
              la misma obsesión: ser imposibles de confundir.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="border border-white/10 rounded-2xl bg-surreal-dark/40 p-5 max-w-xs"
          >
            <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-surreal-orange mb-3">
              · Cómo lo abordamos ·
            </p>
            <p className="text-surreal-beige/80 text-sm leading-relaxed">
              Empezamos por el porqué, después el cómo. Nunca al revés. Esa
              terquedad es lo único que no negociamos.
            </p>
          </motion.div>
        </motion.div>

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            visible: {
              transition: { staggerChildren: 0.08, delayChildren: 0.05 },
            },
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
        >
          {services.map((s) => (
            <motion.li
              key={s.slug}
              variants={{
                hidden: { y: 60, opacity: 0 },
                visible: {
                  y: 0,
                  opacity: 1,
                  transition: {
                    duration: 0.7,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  },
                },
              }}
            >
              <Link
                href={`/servicios#${s.slug}`}
                data-cursor-expand
                className="group relative block h-full overflow-hidden rounded-3xl border border-white/10 bg-surreal-dark/60 backdrop-blur-sm hover:border-surreal-orange transition-all duration-500 hover:shadow-[0_30px_60px_-20px_rgba(255,78,14,0.4)]"
              >
                {/* Imagen de fondo */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surreal-dark via-surreal-dark/40 to-transparent" />
                  {/* Número grande */}
                  <span
                    aria-hidden
                    className="absolute top-4 right-5 font-poppins font-black text-5xl md:text-6xl text-white/85 leading-none select-none"
                  >
                    {s.n}
                  </span>
                  {/* Icon flotante */}
                  <span className="absolute top-5 left-5 w-11 h-11 rounded-full bg-surreal-orange/95 flex items-center justify-center text-white border border-white/20 backdrop-blur-sm">
                    <s.Icon size={20} strokeWidth={1.6} />
                  </span>
                </div>

                {/* Body */}
                <div className="relative p-7 md:p-8">
                  <h3 className="font-poppins font-black text-2xl md:text-3xl text-white leading-tight">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-surreal-beige/80">
                    {s.desc}
                  </p>

                  <p className="mt-5 italic font-light text-surreal-orange text-sm md:text-base">
                    &ldquo;{s.highlight}&rdquo;
                  </p>

                  <div className="mt-6 pt-5 border-t border-white/10 flex items-end justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {s.tags.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[10px] tracking-[0.2em] uppercase border border-white/20 rounded-full px-2.5 py-1 text-surreal-beige group-hover:border-surreal-orange/60 transition-colors duration-500"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <ArrowUpRight
                      size={22}
                      strokeWidth={1.5}
                      className="text-surreal-beige group-hover:text-surreal-orange group-hover:rotate-45 transition-all duration-500 flex-shrink-0"
                    />
                  </div>
                </div>
              </Link>
            </motion.li>
          ))}
        </motion.ul>

        {/* CTA inferior */}
        <div className="mt-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-t border-white/10 pt-10">
          <p className="text-surreal-beige/70 text-base md:text-lg max-w-md">
            ¿Quieres ver cómo trabajamos cada disciplina? Tenemos un
            recorrido completo de cada servicio.
          </p>
          <Link
            href="/servicios"
            data-cursor-expand
            className="inline-flex items-center gap-3 bg-surreal-orange text-white font-poppins font-bold tracking-[0.2em] text-xs uppercase rounded-full px-8 py-4 hover:bg-white hover:text-surreal-orange transition-all duration-500"
          >
            Ver todos los servicios
            <ArrowUpRight size={16} strokeWidth={2} />
          </Link>
        </div>
      </div>
    </section>
  );
}
