"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import LenguaMark from "@/components/ui/LenguaMark";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const PROBLEM_BULLETS = [
  "Reduce el impacto emocional",
  "Hace que las marcas se perciban intercambiables",
  "Elimina la recordación visual",
  "Convierte la creatividad en algo predecible",
];

const SOLUTION_PILLARS = [
  { label: "Impacto", n: "01" },
  { label: "Libertad", n: "02" },
  { label: "Recordación", n: "03" },
];

export default function Manifesto() {
  const rootRef = useRef<HTMLElement>(null);
  const explosiveRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Frase explosiva — reveal por palabra cuando entra a viewport
      const words = explosiveRef.current?.querySelectorAll(".explosive-word");
      if (words?.length) {
        // Holgura vertical para que descenders/italic no se recorten
        gsap.set(words, { clipPath: "inset(-15% 100% -15% 0)" });
        gsap.to(words, {
          clipPath: "inset(-15% 0% -15% 0)",
          stagger: 0.25,
          duration: 1.4,
          ease: "expo.out",
          scrollTrigger: {
            trigger: explosiveRef.current,
            start: "top 75%",
            end: "top 30%",
            toggleActions: "play none none reverse",
          },
        });
      }
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="manifesto"
      ref={rootRef}
      className="relative bg-surreal-navy text-white overflow-hidden"
    >
      {/* Grain overlay */}
      <div className="absolute inset-0 grain-overlay pointer-events-none" />

      {/* Watermark de fondo */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 z-0 pointer-events-none select-none whitespace-nowrap">
        <span className="font-poppins font-black uppercase text-[18vw] leading-none tracking-tighter text-white/[0.025]">
          Manifiesto
        </span>
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative pt-32 md:pt-40 pb-12 text-center z-10 px-6"
      >
        <p className="font-mono text-xs md:text-sm tracking-[0.5em] uppercase text-surreal-orange mb-5">
          · Manifiesto ·
        </p>
        <h2 className="font-poppins font-black text-4xl md:text-7xl tracking-tight">
          Contexto y problema de{" "}
          <span className="italic font-light text-surreal-beige">marca</span>
        </h2>
      </motion.div>

      {/* Bloque principal: 3 columnas */}
      <div className="relative max-w-[1500px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center pb-32 z-10">
        {/* Columna izquierda — EL PROBLEMA */}
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="md:col-span-4 md:order-1"
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.4em] uppercase text-surreal-orange mb-6">
            <span className="w-10 h-px bg-surreal-orange" />
            El Problema
          </div>
          <h3 className="font-poppins font-black text-3xl md:text-4xl leading-[1.05] mb-7">
            Hoy, muchas agencias comunican{" "}
            <span className="italic font-light text-surreal-beige">
              exactamente
            </span>{" "}
            igual.
          </h3>
          <p className="text-base md:text-lg text-surreal-beige/90 mb-6 leading-relaxed">
            En una industria donde todas prometen &ldquo;ideas innovadoras&rdquo;,
            lo verdaderamente diferencial no es verse moderno. Es construir una
            identidad imposible de confundir.
          </p>
          <ul className="space-y-3">
            {PROBLEM_BULLETS.map((b, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-base text-surreal-beige"
              >
                <span className="mt-2.5 inline-block w-2 h-2 rounded-full bg-surreal-orange flex-shrink-0" />
                {b}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Columna central — Imagen del manual de marca */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="md:col-span-4 md:order-2 relative flex items-center justify-center my-10 md:my-0"
        >
          {/* Halo blur naranja */}
          <motion.div
            animate={{ scale: [1, 1.08, 1], opacity: [0.18, 0.28, 0.18] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute aspect-square w-[70vw] md:w-[28vw] rounded-full bg-surreal-orange blur-3xl"
          />

          {/* Anillo punteado rotante */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute aspect-square w-[78vw] md:w-[30vw] rounded-full border border-dashed border-surreal-orange/25 pointer-events-none"
          />

          {/* Imagen del manual de marca: boca + manos (PNG sin fondo) */}
          <div className="relative aspect-[3/4] w-[78vw] md:w-[32vw]">
            <Image
              src="/boca-surreal.png"
              alt="Provocación visual — imagen del manual de marca Surreal"
              fill
              sizes="(min-width: 768px) 32vw, 78vw"
              className="object-contain drop-shadow-[0_30px_80px_rgba(255,78,14,0.35)]"
              priority={false}
            />
            {/* Etiqueta orbital */}
            <div className="absolute top-4 left-4 font-mono text-[10px] tracking-[0.4em] uppercase text-white bg-black/40 backdrop-blur-md rounded-full px-3 py-1.5 border border-white/15">
              · Provocación 01 ·
            </div>
          </div>

          {/* Lengua como sticker en la esquina */}
          <div className="absolute -bottom-4 -right-3 md:-right-6 z-10">
            <LenguaMark size={110} bobbing variant="stamp" />
          </div>

          {/* Etiqueta inferior */}
          <div className="absolute -bottom-10 left-6 font-mono text-[10px] md:text-xs tracking-[0.4em] uppercase text-surreal-beige/60 whitespace-nowrap">
            · 2025 — Surreal ·
          </div>
        </motion.div>

        {/* Columna derecha — LA SOLUCIÓN */}
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.9,
            delay: 0.2,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="md:col-span-4 md:order-3"
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.4em] uppercase text-surreal-orange mb-6">
            La Solución
            <span className="w-10 h-px bg-surreal-orange" />
          </div>
          <blockquote className="font-poppins italic font-light text-3xl md:text-4xl leading-[1.1] text-white mb-7">
            &ldquo;La creatividad debe sentirse antes de explicarse.&rdquo;
          </blockquote>
          <p className="text-base md:text-lg text-surreal-beige/90 mb-7 leading-relaxed">
            La identidad de Surreal no busca solo verse estética. Busca
            transmitir imaginación, irreverencia y personalidad desde el primer
            contacto visual. Tres pilares sostienen todo lo que hacemos:
          </p>
          <div className="flex flex-col gap-3">
            {SOLUTION_PILLARS.map((p, i) => (
              <motion.div
                key={i}
                initial={{ x: 30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.12, duration: 0.6 }}
                whileHover={{ x: 6 }}
                className="group flex items-center gap-4 border border-surreal-orange/40 rounded-full px-5 py-3 hover:bg-surreal-orange hover:border-surreal-orange transition-colors duration-300 cursor-default"
                data-cursor-expand
              >
                <span className="font-mono text-[10px] tracking-[0.3em] text-surreal-orange/70 group-hover:text-white/80 transition-colors duration-300">
                  {p.n}
                </span>
                <span className="w-px h-4 bg-surreal-orange/40 group-hover:bg-white/40 transition-colors" />
                <span className="font-poppins font-bold text-sm md:text-base tracking-wide uppercase text-surreal-orange group-hover:text-white transition-colors duration-300">
                  {p.label}
                </span>
                <span className="ml-auto text-surreal-orange/60 group-hover:text-white group-hover:translate-x-1 transition-all duration-300">
                  →
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ─────────────────────────────────────────────────────
          Separador superior: marquesina con palabras-pilar.
          Anuncia visualmente el cambio de capítulo.
          ───────────────────────────────────────────────────── */}
      <div className="relative mt-24 md:mt-32 z-10 overflow-hidden border-y border-surreal-orange/30 bg-surreal-dark/70 py-5 md:py-6">
        <div className="flex animate-marquee will-change-transform">
          {[0, 1].map((track) => (
            <div
              key={track}
              aria-hidden={track === 1}
              className="flex shrink-0 items-center gap-10 pr-10 font-poppins font-black uppercase text-2xl md:text-3xl tracking-tight whitespace-nowrap"
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="flex items-center gap-10">
                  <span className="text-surreal-orange">Capítulo 02</span>
                  <span className="text-surreal-beige/40">·</span>
                  <span className="text-surreal-beige italic font-light">
                    La promesa
                  </span>
                  <span className="text-surreal-beige/40">·</span>
                  <span className="text-surreal-orange">Surreal</span>
                  <span className="text-surreal-beige/40">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
        {/* Gradiente lateral para que el loop se vea infinito */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-surreal-dark to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-surreal-dark to-transparent pointer-events-none" />
      </div>

      {/* ─────────────────────────────────────────────────────
          Bloque dedicado a la frase explosiva.
          Fondo distinto (surreal-dark) para que se sienta
          como una página aparte del manual.
          ───────────────────────────────────────────────────── */}
      <div className="relative bg-surreal-dark overflow-hidden">
        {/* Grain extra para diferenciar texturalmente */}
        <div className="absolute inset-0 grain-overlay pointer-events-none" />

        {/* Líneas decorativas verticales en los costados */}
        <div className="absolute inset-y-0 left-6 md:left-12 w-px bg-gradient-to-b from-transparent via-surreal-orange/40 to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-6 md:right-12 w-px bg-gradient-to-b from-transparent via-surreal-orange/40 to-transparent pointer-events-none" />

        {/* Numero de capítulo gigante de fondo */}
        <span
          aria-hidden
          className="absolute -top-8 md:-top-10 left-1/2 -translate-x-1/2 font-poppins font-black text-[28vw] md:text-[20vw] leading-none text-surreal-orange/[0.05] select-none pointer-events-none tracking-tighter"
        >
          02
        </span>

        <div className="relative py-28 md:py-44 px-6 text-center z-10">
          {/* Etiqueta de capítulo */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-4 mb-10 md:mb-14"
          >
            <span className="h-px w-14 bg-surreal-orange" />
            <span className="font-mono text-xs tracking-[0.55em] uppercase text-surreal-orange">
              La promesa
            </span>
            <span className="h-px w-14 bg-surreal-orange" />
          </motion.div>

          {/* Frase explosiva */}
          <h3
            ref={explosiveRef}
            aria-label="Imposible de confundir."
            className="font-poppins font-black uppercase text-[clamp(2.8rem,11vw,11rem)] leading-[1.15] tracking-tighter text-white"
          >
            <span className="explosive-word inline-block py-2">Imposible</span>{" "}
            <span className="explosive-word inline-block italic font-light text-surreal-orange py-2">
              de
            </span>{" "}
            <span className="explosive-word inline-block py-2">Confundir.</span>
          </h3>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 1 }}
            className="mt-12 max-w-2xl mx-auto text-base md:text-lg italic font-light text-surreal-beige leading-snug"
          >
            Esa es la promesa que firma cada pieza que sale del estudio.
            Si una marca pasa por nuestras manos y se siente como cualquier
            otra, fallamos.
          </motion.p>

          {/* Firma estilo manual */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-14 flex items-center justify-center gap-4 font-mono text-[10px] md:text-xs tracking-[0.4em] uppercase text-surreal-beige/50"
          >
            <span>— Surreal Studio</span>
            <span className="w-1 h-1 rounded-full bg-surreal-orange" />
            <span>Lima · Perú</span>
            <span className="w-1 h-1 rounded-full bg-surreal-orange" />
            <span>MMXXV</span>
          </motion.div>
        </div>
      </div>

      {/* Separador inferior — cierre del capítulo */}
      <div className="relative h-12 md:h-16 bg-surreal-dark overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-surreal-orange/50 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center font-mono text-[10px] md:text-xs tracking-[0.5em] uppercase text-surreal-beige/40">
          fin capítulo 02
        </div>
      </div>
    </section>
  );
}
