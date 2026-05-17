"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, Filter } from "lucide-react";

type Work = {
  id: string;
  title: string;
  category: string;
  year: string;
  client: string;
  image: string;
  description: string;
  tags: string[];
};

const ALL_WORKS: Work[] = [
  {
    id: "kapture",
    title: "Kapture",
    category: "Identidad de Marca",
    year: "2025",
    client: "Estudio fotográfico",
    // Mockup de identidad · papelería + tarjetas
    image:
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1400&auto=format&fit=crop",
    description:
      "Sistema visual para un estudio fotográfico que necesitaba dejar de parecerse a su competencia. Renombramos, rediseñamos y reescribimos la marca de raíz.",
    tags: ["Logo", "Sistema", "Manual", "Naming"],
  },
  {
    id: "vanta",
    title: "Vanta Studio",
    category: "Diseño Editorial",
    year: "2024",
    client: "Revista cultural",
    // Diagramación de revista abierta
    image:
      "https://images.unsplash.com/photo-1586941962765-d3896cc85ac8?q=80&w=1200&auto=format&fit=crop",
    description:
      "Rediseño completo de una revista trimestral. Diagramación experimental sin perder la legibilidad — un acto de equilibrio que tomó 3 meses.",
    tags: ["Editorial", "Print", "Layout"],
  },
  {
    id: "noor",
    title: "Noor",
    category: "Estrategia Creativa",
    year: "2024",
    client: "Marca de skincare",
    // Packaging cosmético minimalista
    image:
      "https://images.unsplash.com/photo-1607006344380-b6775a0824a7?q=80&w=900&auto=format&fit=crop",
    description:
      "Posicionamiento de marca para una línea de skincare que buscaba diferenciarse en un sector saturado de minimalismo escandinavo.",
    tags: ["Strategy", "Naming", "Tone"],
  },
  {
    id: "aura",
    title: "Aura Labs",
    category: "Contenido Visual",
    year: "2025",
    client: "Tech startup",
    // Dirección de arte · luces de color
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=900&auto=format&fit=crop",
    description:
      "Campaña audiovisual de lanzamiento. Fotografía, video y motion graphics con narrativa común: la ciencia detrás de lo invisible.",
    tags: ["Foto", "Video", "Motion"],
  },
  {
    id: "prism",
    title: "Prism",
    category: "Identidad de Marca",
    year: "2023",
    client: "Galería de arte",
    // Sistema gráfico · piezas de identidad
    image:
      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?q=80&w=1400&auto=format&fit=crop",
    description:
      "Identidad para una galería emergente. El logo cambia su geometría según el medio — un sistema vivo, no una marca fija.",
    tags: ["Logo", "Variable", "Sistema"],
  },
  {
    id: "ferment",
    title: "Ferment",
    category: "Diseño Editorial",
    year: "2025",
    client: "Casa de panificación",
    // Packaging artesanal de panificación
    image:
      "https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?q=80&w=1200&auto=format&fit=crop",
    description:
      "Manual de receta y packaging para una boutique de pan de masa madre. Cada empaque es una pieza coleccionable.",
    tags: ["Packaging", "Manual", "Print"],
  },
  {
    id: "umbra",
    title: "Umbra",
    category: "Estrategia Creativa",
    year: "2024",
    client: "Productora de cine",
    // Storyboard / dirección de arte cine
    image:
      "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?q=80&w=1400&auto=format&fit=crop",
    description:
      "Reposicionamiento de productora indie que buscaba pasar de festivales a streaming. Tono, manifiesto y arquitectura de marca.",
    tags: ["Strategy", "Tone", "Manifesto"],
  },
  {
    id: "noctis",
    title: "Noctis",
    category: "Contenido Visual",
    year: "2025",
    client: "Marca de fragancias",
    // Frasco de perfume con iluminación dramática
    image:
      "https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=900&auto=format&fit=crop",
    description:
      "Dirección de arte para una colección de perfumería nicho. Sesión fotográfica conceptual con esculturas griegas e iluminación dramática.",
    tags: ["Foto", "Dirección", "Concept"],
  },
  {
    id: "halo",
    title: "Halo Coffee",
    category: "Identidad de Marca",
    year: "2024",
    client: "Cafetería de especialidad",
    // Packaging café · bolsa con etiqueta
    image:
      "https://images.unsplash.com/photo-1559525839-d9acfd4ed3a9?q=80&w=1200&auto=format&fit=crop",
    description:
      "Branding completo para una cafetería que abrió 4 sucursales en 8 meses. Sistema escalable, packaging modular, manual de uso.",
    tags: ["Branding", "Packaging", "Signage"],
  },
];

const CATEGORIES = [
  "Todos",
  "Identidad de Marca",
  "Diseño Editorial",
  "Estrategia Creativa",
  "Contenido Visual",
] as const;

export default function TrabajosPage() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("Todos");
  const [active, setActive] = useState<Work | null>(null);

  const filtered = useMemo(() => {
    if (filter === "Todos") return ALL_WORKS;
    return ALL_WORKS.filter((w) => w.category === filter);
  }, [filter]);

  return (
    <main className="relative min-h-screen bg-surreal-navy text-white pt-32 md:pt-40 pb-32">
      {/* Watermark de fondo */}
      <div className="absolute top-32 left-0 right-0 pointer-events-none select-none overflow-hidden">
        <p className="font-poppins font-black text-[22vw] leading-[0.85] tracking-tighter text-white/[0.025] whitespace-nowrap text-center">
          PORTFOLIO
        </p>
      </div>

      <div className="relative max-w-[1600px] mx-auto px-6 md:px-12">
        {/* Breadcrumb */}
        <div className="mb-8 font-mono text-xs tracking-[0.3em] uppercase text-surreal-beige/60">
          <Link
            href="/"
            className="hover:text-surreal-orange transition-colors"
          >
            Inicio
          </Link>
          <span className="mx-2 text-surreal-orange">/</span>
          <span className="text-surreal-orange">Trabajos</span>
        </div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-12 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div>
            <p className="font-mono text-xs md:text-sm tracking-[0.5em] uppercase text-surreal-orange mb-6">
              · Portafolio completo ·
            </p>
            <h1 className="font-poppins font-black text-6xl md:text-[11rem] leading-[0.82] tracking-tighter">
              Trabajos
              <span className="block text-surreal-orange italic font-light text-3xl md:text-5xl mt-3">
                que no se olvidan.
              </span>
            </h1>
          </div>
          <p className="max-w-md text-base md:text-lg text-surreal-beige/90 leading-relaxed">
            Una selección curada de proyectos recientes. Cada caso aquí fue una
            colaboración real — sin imágenes de stock, sin promesas vacías.
          </p>
        </motion.div>

        {/* Filtros */}
        <div className="mb-12 flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-2 font-mono text-xs tracking-[0.3em] uppercase text-surreal-beige/60 mr-2">
            <Filter size={14} />
            Filtrar
          </span>
          {CATEGORIES.map((c) => {
            const isActive = filter === c;
            return (
              <button
                key={c}
                onClick={() => setFilter(c)}
                data-cursor-expand
                className={`font-mono text-xs tracking-[0.2em] uppercase rounded-full px-5 py-2.5 border transition-all duration-400 ${
                  isActive
                    ? "bg-surreal-orange border-surreal-orange text-white"
                    : "border-white/15 text-surreal-beige hover:border-surreal-orange hover:text-surreal-orange"
                }`}
              >
                {c}
              </button>
            );
          })}
          <span className="ml-auto font-mono text-xs tracking-[0.3em] uppercase text-surreal-beige/50">
            {String(filtered.length).padStart(2, "0")} casos
          </span>
        </div>

        {/* Grid */}
        <motion.ul
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((w, i) => (
              <motion.li
                key={w.id}
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.06,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                onClick={() => setActive(w)}
                data-cursor-expand
                className="group relative overflow-hidden rounded-2xl cursor-pointer aspect-[4/5] bg-surreal-dark"
              >
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={w.image}
                    alt={w.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover grayscale contrast-110 group-hover:grayscale-0 transition-all duration-700"
                  />
                </motion.div>

                {/* Año arriba */}
                <div className="absolute top-5 left-5 font-mono text-xs tracking-[0.3em] uppercase text-white bg-black/50 backdrop-blur-md rounded-full px-3 py-1.5 border border-white/15">
                  {w.year}
                </div>

                {/* Overlay naranja */}
                <div className="absolute inset-0 bg-surreal-orange/0 group-hover:bg-surreal-orange/90 transition-all duration-500 flex flex-col justify-between p-6 md:p-8 opacity-0 group-hover:opacity-100">
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs tracking-[0.3em] uppercase text-white/90 bg-white/15 backdrop-blur-sm rounded-full px-3 py-1.5 border border-white/25">
                      {w.category}
                    </span>
                    <ArrowUpRight
                      size={26}
                      strokeWidth={1.5}
                      className="text-white -translate-x-2 -translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500"
                    />
                  </div>
                  <div>
                    <p className="font-mono text-xs tracking-[0.3em] uppercase text-white/80 mb-2">
                      {w.client}
                    </p>
                    <h3 className="font-poppins font-black text-3xl md:text-4xl text-white leading-none mb-3">
                      {w.title}
                    </h3>
                    <p className="text-sm text-white/90 max-w-xs line-clamp-2 leading-snug">
                      {w.description}
                    </p>
                  </div>
                </div>

                {/* Etiqueta inferior siempre visible */}
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 bg-gradient-to-t from-black/85 via-black/40 to-transparent group-hover:opacity-0 transition-opacity duration-300">
                  <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/70 mb-1">
                    {w.category}
                  </p>
                  <h3 className="font-poppins font-bold text-2xl md:text-3xl text-white leading-tight">
                    {w.title}
                  </h3>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {/* CTA inferior */}
        <div className="mt-24 text-center">
          <p className="font-mono text-xs tracking-[0.4em] uppercase text-surreal-beige/60 mb-4">
            · ¿Te imaginas tu marca aquí? ·
          </p>
          <Link
            href="/contacto"
            className="inline-flex items-center gap-3 bg-surreal-orange text-white font-poppins font-bold tracking-[0.2em] text-xs uppercase rounded-full px-10 py-5 hover:bg-white hover:text-surreal-orange transition-all duration-500"
            data-cursor-expand
          >
            Iniciar mi proyecto
            <ArrowUpRight size={16} strokeWidth={2} />
          </Link>
        </div>
      </div>

      {/* Modal de detalle */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[200] bg-surreal-dark/96 backdrop-blur-xl flex items-center justify-center p-6 md:p-12 overflow-y-auto"
            onClick={() => setActive(null)}
          >
            <button
              onClick={() => setActive(null)}
              className="fixed top-6 right-6 md:top-10 md:right-10 w-12 h-12 rounded-full border border-surreal-orange/40 flex items-center justify-center text-white hover:bg-surreal-orange hover:border-surreal-orange transition-all duration-300 z-10"
              aria-label="Cerrar"
            >
              <X size={22} strokeWidth={1.5} />
            </button>

            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative w-full max-w-[1200px] my-auto grid md:grid-cols-2 gap-8 md:gap-12"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <Image
                  src={active.image}
                  alt={active.title}
                  fill
                  sizes="50vw"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="flex flex-col justify-center">
                <p className="font-mono text-xs tracking-[0.4em] uppercase text-surreal-orange mb-3">
                  {active.category} · {active.year}
                </p>
                <h2 className="font-poppins font-black text-5xl md:text-7xl text-white leading-none mb-4">
                  {active.title}
                </h2>
                <p className="font-mono text-xs tracking-[0.3em] uppercase text-surreal-beige/70 mb-8">
                  Cliente · {active.client}
                </p>
                <p className="text-lg md:text-xl text-surreal-beige leading-relaxed mb-8">
                  {active.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-10">
                  {active.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs tracking-[0.2em] uppercase border border-surreal-orange/40 rounded-full px-3 py-1.5 text-surreal-orange"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <Link
                  href="/contacto"
                  onClick={() => setActive(null)}
                  className="inline-flex items-center gap-2 self-start bg-surreal-orange text-white font-poppins font-bold tracking-[0.2em] text-xs uppercase rounded-full px-8 py-4 hover:bg-white hover:text-surreal-orange transition-all duration-500"
                >
                  Quiero algo así
                  <ArrowUpRight size={14} strokeWidth={2} />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
