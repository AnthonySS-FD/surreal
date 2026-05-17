"use client";
import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import ScrambleText from "@/components/ui/ScrambleText";

type Work = {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
  className: string;
  size: "lg" | "md" | "vertical" | "sm" | "wide";
};

const works: Work[] = [
  {
    id: "kapture",
    title: "Kapture",
    category: "Identidad de Marca",
    year: "2025",
    // Diseño de branding · papelería sobre mesa
    image:
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1400&auto=format&fit=crop",
    className: "md:col-span-7 md:row-span-2",
    size: "lg",
  },
  {
    id: "vanta",
    title: "Vanta Studio",
    category: "Diseño Editorial",
    year: "2024",
    // Diagramación de revista abierta
    image:
      "https://images.unsplash.com/photo-1586941962765-d3896cc85ac8?q=80&w=1200&auto=format&fit=crop",
    className: "md:col-span-5 md:row-span-1",
    size: "md",
  },
  {
    id: "noor",
    title: "Noor",
    category: "Estrategia Creativa",
    year: "2024",
    // Packaging de cosméticos minimalista
    image:
      "https://images.unsplash.com/photo-1607006344380-b6775a0824a7?q=80&w=900&auto=format&fit=crop",
    className: "md:col-span-2 md:row-span-2",
    size: "vertical",
  },
  {
    id: "aura",
    title: "Aura Labs",
    category: "Contenido Visual",
    year: "2025",
    // Dirección de arte · sesión fotográfica con luces de color
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=900&auto=format&fit=crop",
    className: "md:col-span-3 md:row-span-1",
    size: "sm",
  },
  {
    id: "prism",
    title: "Prism",
    category: "Identidad de Marca",
    year: "2023",
    // Sistema gráfico · piezas de identidad sobre mesa
    image:
      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?q=80&w=1400&auto=format&fit=crop",
    className: "md:col-span-7 md:row-span-1",
    size: "wide",
  },
];

export default function Works() {
  const [active, setActive] = useState<Work | null>(null);
  const [titleInView, setTitleInView] = useState(false);

  return (
    <section
      id="works"
      className="relative bg-surreal-dark py-28 md:py-40 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <motion.div
          onViewportEnter={() => setTitleInView(true)}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <p className="font-mono text-[10px] tracking-[0.5em] uppercase text-surreal-orange mb-5">
              · Portfolio ·
            </p>
            <ScrambleText
              as="h2"
              text="TRABAJOS"
              trigger={titleInView}
              className="font-poppins font-black text-6xl md:text-[10rem] leading-[0.85] tracking-tighter text-white"
            />
          </div>
          <p className="max-w-md text-surreal-beige/80 text-base md:text-lg">
            Una selección reciente. Cada proyecto cuenta una historia visual
            distinta — pero todos comparten un mismo ADN.
          </p>
        </motion.div>

        <ul className="grid grid-cols-1 md:grid-cols-12 md:auto-rows-[clamp(220px,28vw,360px)] gap-4 md:gap-5">
          {works.map((w, i) => (
            <motion.li
              key={w.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: i * 0.08,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${w.className}`}
              onClick={() => setActive(w)}
              data-cursor-expand
            >
              <motion.div whileHover={{ scale: 1.08 }} transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }} className="relative w-full h-full">
                <Image
                  src={w.image}
                  alt={w.title}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover grayscale contrast-110 group-hover:grayscale-0 transition-all duration-700"
                />
              </motion.div>

              {/* Overlay naranja */}
              <div className="absolute inset-0 bg-surreal-orange/0 group-hover:bg-surreal-orange/85 transition-all duration-500 flex flex-col justify-between p-6 md:p-8 opacity-0 group-hover:opacity-100">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/90 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 border border-white/20">
                    {w.category}
                  </span>
                  <ArrowUpRight
                    size={22}
                    strokeWidth={1.5}
                    className="text-white -translate-x-2 group-hover:translate-x-0 transition-transform duration-500"
                  />
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/70 mb-2">
                    Caso · {w.year}
                  </p>
                  <h3 className="font-poppins font-black text-3xl md:text-5xl text-white leading-none">
                    {w.title}
                  </h3>
                </div>
              </div>

              {/* Etiqueta inferior siempre visible */}
              <div className="absolute bottom-0 left-0 right-0 p-5 flex items-center justify-between bg-gradient-to-t from-black/70 to-transparent group-hover:opacity-0 transition-opacity duration-300">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/60">
                    {w.category}
                  </p>
                  <h3 className="font-poppins font-bold text-xl md:text-2xl text-white">
                    {w.title}
                  </h3>
                </div>
                <span className="font-mono text-xs tracking-wider text-white/50">
                  · {w.year}
                </span>
              </div>
            </motion.li>
          ))}
        </ul>

        <div className="mt-20 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 font-poppins font-bold tracking-[0.2em] text-xs uppercase text-surreal-beige hover:text-surreal-orange transition-colors"
          >
            <span className="h-px w-12 bg-surreal-orange" />
            ¿Quieres ser el próximo caso?
            <span className="h-px w-12 bg-surreal-orange" />
          </a>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[200] bg-surreal-dark/95 backdrop-blur-xl flex items-center justify-center p-6 md:p-12"
            onClick={() => setActive(null)}
          >
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActive(null)}
              className="absolute top-6 right-6 md:top-10 md:right-10 w-12 h-12 rounded-full border border-surreal-orange/40 flex items-center justify-center text-white hover:bg-surreal-orange hover:border-surreal-orange transition-all duration-300 z-10"
              aria-label="Cerrar"
            >
              <X size={22} strokeWidth={1.5} />
            </motion.button>

            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative w-full max-w-[1200px] max-h-[85vh] aspect-[16/10]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={active.image}
                alt={active.title}
                fill
                sizes="90vw"
                className="object-cover rounded-2xl"
                priority
              />
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10 bg-gradient-to-t from-black to-transparent rounded-b-2xl">
                <p className="font-mono text-[10px] tracking-[0.4em] uppercase text-surreal-orange mb-2">
                  {active.category} · {active.year}
                </p>
                <h3 className="font-poppins font-black text-4xl md:text-6xl text-white leading-none">
                  {active.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
