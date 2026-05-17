"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  Smartphone,
  Target,
  Globe,
  ShoppingBag,
  Camera,
  ArrowUpRight,
  Check,
} from "lucide-react";
import LenguaMark from "@/components/ui/LenguaMark";

type Service = {
  slug: string;
  n: string;
  Icon: typeof Sparkles;
  title: string;
  tagline: string;
  intro: string;
  deliverables: string[];
  process: string[];
  tools: string[];
  duration: string;
  image: string;
};

const services: Service[] = [
  {
    slug: "branding",
    n: "01",
    Icon: Sparkles,
    title: "Branding",
    tagline: "Imposible de confundir",
    intro:
      "Construimos identidades de marca que no se parecen a nada del sector. Cada decisión —tipográfica, cromática, conceptual— pasa por el filtro del manifiesto.",
    deliverables: [
      "Naming + concepto verbal",
      "Logotipo + sistema visual completo",
      "Manual de marca extendido",
      "Aplicaciones (papelería, RR.SS., señalética)",
      "Mood-board + dirección de arte",
    ],
    process: [
      "Inmersión + descubrimiento",
      "Concepto + posicionamiento",
      "Diseño + iteración",
      "Manual + handoff",
    ],
    tools: ["Figma", "Illustrator", "InDesign", "After Effects"],
    duration: "6 – 10 semanas",
    image:
      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?q=80&w=1400&auto=format&fit=crop",
  },
  {
    slug: "redes-sociales",
    n: "02",
    Icon: Smartphone,
    title: "Redes Sociales",
    tagline: "Detenemos el scroll",
    intro:
      "Estrategia y producción mensual para marcas que no quieren contenido genérico. Mezclamos copy, dirección de arte y formato nativo de cada red.",
    deliverables: [
      "Estrategia + tono editorial",
      "Parrilla mensual (feed + stories + reels)",
      "Dirección de arte + sesiones",
      "Community management opcional",
      "Reporte de métricas mensual",
    ],
    process: [
      "Auditoría + estrategia inicial",
      "Calendario editorial",
      "Producción y publicación",
      "Optimización mes a mes",
    ],
    tools: ["Meta Business", "TikTok Creator", "Notion", "Capcut"],
    duration: "Plan mensual continuo",
    image:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1400&auto=format&fit=crop",
  },
  {
    slug: "trafficker",
    n: "03",
    Icon: Target,
    title: "Trafficker · Performance",
    tagline: "Resultados, no impresiones",
    intro:
      "Campañas que pagan lo que prometen. Estructuras de cuenta limpias, creatividades testeadas, KPIs ligados a negocio — no a vanity metrics.",
    deliverables: [
      "Setup de cuentas y píxeles",
      "Estrategia full-funnel",
      "Creatividades + variantes A/B",
      "Optimización semanal",
      "Dashboard en vivo (Looker Studio)",
    ],
    process: [
      "Auditoría + setup técnico",
      "Lanzamiento + aprendizaje",
      "Escalado + optimización",
      "Reportes mensuales claros",
    ],
    tools: ["Meta Ads", "Google Ads", "TikTok Ads", "GA4", "Looker"],
    duration: "Mínimo 3 meses",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1400&auto=format&fit=crop",
  },
  {
    slug: "webs",
    n: "04",
    Icon: Globe,
    title: "Páginas Web",
    tagline: "Performance + arte",
    intro:
      "Sitios que se sienten como una pieza editorial pero rinden como producto. Diseño hecho en Figma, código en Next.js, animaciones con propósito.",
    deliverables: [
      "Sitio responsive completo",
      "Animaciones e interacciones a medida",
      "SEO técnico + Core Web Vitals",
      "CMS opcional (Sanity / Strapi)",
      "Mantenimiento + soporte",
    ],
    process: [
      "Wireframes + diseño",
      "Desarrollo + animaciones",
      "QA + performance",
      "Lanzamiento + capacitación",
    ],
    tools: ["Next.js", "Tailwind", "Framer Motion", "GSAP", "Vercel"],
    duration: "4 – 8 semanas",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=1400&auto=format&fit=crop",
  },
  {
    slug: "ecommerce",
    n: "05",
    Icon: ShoppingBag,
    title: "E-commerce",
    tagline: "Diseño que vende",
    intro:
      "Tiendas online que no se parecen a templates. Optimizadas para conversión, integradas con tu stock y pensadas para escalar.",
    deliverables: [
      "Tienda diseñada + desarrollada",
      "Catálogo, checkout y pasarela",
      "Integraciones (ERP, envío, CRM)",
      "Optimización de conversión (CRO)",
      "Capacitación del equipo",
    ],
    process: [
      "Estrategia + arquitectura",
      "Diseño + desarrollo",
      "Setup operativo",
      "Lanzamiento + escalado",
    ],
    tools: ["Shopify", "WooCommerce", "Stripe", "Klaviyo", "Hotjar"],
    duration: "6 – 12 semanas",
    image:
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=1400&auto=format&fit=crop",
  },
  {
    slug: "contenido-visual",
    n: "06",
    Icon: Camera,
    title: "Contenido Visual",
    tagline: "Sin necesitar palabras",
    intro:
      "Fotografía, video y motion graphics con sello surrealista. Dirección de arte que comunica concepto, no solo producto.",
    deliverables: [
      "Sesiones de fotografía",
      "Video corporativo / producto",
      "Reels y piezas para RR.SS.",
      "Motion graphics + animación",
      "Estilismo + locación",
    ],
    process: [
      "Brief + moodboard",
      "Pre-producción",
      "Rodaje / sesión",
      "Post + entrega final",
    ],
    tools: ["Sony A7", "DaVinci", "Premiere", "After Effects", "Lightroom"],
    duration: "2 – 5 semanas",
    image:
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1400&auto=format&fit=crop",
  },
];

export default function ServiciosPage() {
  return (
    <main className="relative min-h-screen bg-surreal-navy text-white pt-32 md:pt-40 pb-32 overflow-hidden grain-overlay">
      {/* Decoración */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ opacity: [0.06, 0.14, 0.06] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -top-40 right-0 w-[60vw] h-[40vw] bg-surreal-orange blur-3xl rounded-full"
        />
        <p className="absolute bottom-10 left-0 right-0 font-poppins font-black text-[22vw] leading-[0.85] tracking-tighter text-white/[0.025] whitespace-nowrap text-center select-none">
          SERVICIOS
        </p>
      </div>

      {/* Lenguas decorativas */}
      <div className="absolute top-32 right-6 md:right-20 opacity-70 pointer-events-none z-10">
        <LenguaMark size={120} bobbing variant="stamp" />
      </div>

      <div className="relative max-w-[1500px] mx-auto px-6 md:px-12">
        {/* Breadcrumb */}
        <div className="mb-8 font-mono text-xs tracking-[0.3em] uppercase text-surreal-beige/60">
          <Link
            href="/"
            className="hover:text-surreal-orange transition-colors"
          >
            Inicio
          </Link>
          <span className="mx-2 text-surreal-orange">/</span>
          <span className="text-surreal-orange">Servicios</span>
        </div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="max-w-4xl"
        >
          <p className="font-mono text-xs md:text-sm tracking-[0.5em] uppercase text-surreal-orange mb-6">
            · 06 disciplinas · Una obsesión ·
          </p>
          <h1 className="font-poppins font-black tracking-tighter leading-[0.88] text-5xl md:text-[10rem]">
            Servicios
            <span className="block italic font-light text-surreal-orange text-3xl md:text-5xl mt-3">
              que se contaminan entre sí.
            </span>
          </h1>
          <p className="mt-10 text-lg md:text-2xl text-surreal-beige max-w-3xl italic font-light leading-snug">
            No vendemos paquetes cerrados. Cada proyecto mezcla disciplinas
            según lo que el problema necesita — y rara vez es una sola.
          </p>
        </motion.div>

        {/* Lista de servicios */}
        <div className="mt-24 md:mt-32 space-y-32 md:space-y-44">
          {services.map((s, i) => (
            <ServiceBlock key={s.slug} service={s} index={i} />
          ))}
        </div>

        {/* CTA final */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9 }}
          className="mt-32 md:mt-48 text-center"
        >
          <div className="inline-block mb-8">
            <LenguaMark size={100} bobbing variant="stamp" />
          </div>
          <p className="font-mono text-xs md:text-sm tracking-[0.5em] uppercase text-surreal-orange mb-5">
            · Listos para empezar ·
          </p>
          <h2 className="font-poppins font-black text-4xl md:text-7xl tracking-tight max-w-3xl mx-auto leading-[0.95]">
            Cuéntanos qué necesitas —
            <span className="italic font-light text-surreal-beige"> mezclamos lo que haga falta.</span>
          </h2>
          <Link
            href="/contacto"
            data-cursor-expand
            className="mt-10 inline-flex items-center gap-3 bg-surreal-orange text-white font-poppins font-bold tracking-[0.2em] text-xs uppercase rounded-full px-10 py-5 hover:bg-white hover:text-surreal-orange transition-all duration-500"
          >
            Iniciar conversación
            <ArrowUpRight size={16} strokeWidth={2} />
          </Link>
        </motion.div>
      </div>
    </main>
  );
}

function ServiceBlock({ service, index }: { service: Service; index: number }) {
  const reversed = index % 2 === 1;
  return (
    <motion.section
      id={service.slug}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="scroll-mt-32 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center"
    >
      {/* Imagen */}
      <div
        className={`md:col-span-6 ${
          reversed ? "md:order-2" : "md:order-1"
        }`}
      >
        <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover grayscale contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surreal-navy/80 via-transparent to-transparent" />
          <span
            aria-hidden
            className="absolute top-6 left-6 font-poppins font-black text-7xl md:text-8xl text-white/90 leading-none"
          >
            {service.n}
          </span>
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
            <span className="w-12 h-12 rounded-full bg-surreal-orange flex items-center justify-center text-white border border-white/20">
              <service.Icon size={22} strokeWidth={1.6} />
            </span>
            <p className="font-mono text-[10px] tracking-[0.4em] uppercase text-white/80 bg-black/40 backdrop-blur-md rounded-full px-3 py-1.5">
              {service.duration}
            </p>
          </div>
        </div>
      </div>

      {/* Detalle */}
      <div
        className={`md:col-span-6 ${
          reversed ? "md:order-1" : "md:order-2"
        }`}
      >
        <p className="font-mono text-xs tracking-[0.4em] uppercase text-surreal-orange mb-4">
          · Servicio {service.n} ·
        </p>
        <h2 className="font-poppins font-black text-5xl md:text-7xl leading-[0.92] tracking-tight text-white">
          {service.title}
        </h2>
        <p className="mt-4 italic font-light text-xl md:text-2xl text-surreal-orange">
          &ldquo;{service.tagline}&rdquo;
        </p>
        <p className="mt-6 text-base md:text-lg text-surreal-beige/85 leading-relaxed max-w-xl">
          {service.intro}
        </p>

        {/* Entregables + Proceso */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <p className="font-mono text-[10px] tracking-[0.4em] uppercase text-surreal-orange mb-4">
              · Entregables ·
            </p>
            <ul className="space-y-2.5">
              {service.deliverables.map((d) => (
                <li
                  key={d}
                  className="flex items-start gap-2.5 text-sm md:text-[15px] text-surreal-beige/90"
                >
                  <Check
                    size={16}
                    strokeWidth={2}
                    className="text-surreal-orange flex-shrink-0 mt-0.5"
                  />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[10px] tracking-[0.4em] uppercase text-surreal-orange mb-4">
              · Proceso ·
            </p>
            <ol className="space-y-2.5">
              {service.process.map((p, i) => (
                <li
                  key={p}
                  className="flex items-start gap-3 text-sm md:text-[15px] text-surreal-beige/90"
                >
                  <span className="font-mono text-[10px] text-surreal-orange/70 mt-1 tracking-[0.2em]">
                    0{i + 1}
                  </span>
                  {p}
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Herramientas */}
        <div className="mt-8 pt-6 border-t border-white/10">
          <p className="font-mono text-[10px] tracking-[0.4em] uppercase text-surreal-beige/60 mb-3">
            · Stack / Herramientas ·
          </p>
          <div className="flex flex-wrap gap-2">
            {service.tools.map((t) => (
              <span
                key={t}
                className="font-mono text-[11px] tracking-[0.2em] uppercase border border-surreal-orange/40 rounded-full px-3 py-1.5 text-surreal-beige bg-surreal-orange/5"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <Link
          href="/contacto"
          data-cursor-expand
          className="mt-10 inline-flex items-center gap-2 font-poppins font-bold tracking-[0.2em] text-xs uppercase text-white border-b border-surreal-orange pb-1.5 hover:text-surreal-orange transition-colors"
        >
          Cotizar este servicio
          <ArrowUpRight size={14} strokeWidth={2} />
        </Link>
      </div>
    </motion.section>
  );
}
