"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Sparkles, Eye, Zap, Wand2 } from "lucide-react";
import { useCountUp } from "@/hooks/useCountUp";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const impacts = [
  {
    Icon: Sparkles,
    title: "La marca se siente más creativa",
    desc: "Una identidad que comunica imaginación desde el primer contacto.",
  },
  {
    Icon: Eye,
    title: "Genera curiosidad inmediata",
    desc: "No la pueden ignorar. Algo se quiebra en la rutina visual.",
  },
  {
    Icon: Zap,
    title: "Se percibe moderna y con personalidad",
    desc: "No es trendy: es contemporánea con criterio.",
  },
  {
    Icon: Wand2,
    title: "Rompe la monotonía visual del sector",
    desc: "En un mar de igualdad, te conviertes en una excepción.",
  },
];

function Counter({ target, label, suffix = "" }: { target: number; label: string; suffix?: string }) {
  const [inView, setInView] = useState(false);
  const value = useCountUp(target, 2000, inView);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative text-center group">
      <span
        className="relative block font-poppins font-black text-7xl md:text-9xl text-surreal-navy leading-none tabular-nums"
        style={{
          textShadow:
            "5px 5px 0 rgba(230,213,183,0.7), 2px 2px 0 rgba(255,255,255,0.4)",
        }}
      >
        {value}
        {suffix}
      </span>
      <span className="relative block mt-5 font-mono text-xs md:text-sm tracking-[0.4em] uppercase text-surreal-navy font-bold">
        <span className="inline-block border border-surreal-beige/80 rounded-full px-3 py-1 bg-surreal-orange/30">
          {label}
        </span>
      </span>
    </div>
  );
}

export default function Impact() {
  const rootRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Transición de color de fondo del body
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: "top 80%",
        end: "top 20%",
        scrub: true,
        onUpdate: (self) => {
          if (rootRef.current) {
            const p = self.progress;
            const r1 = 30, g1 = 34, b1 = 61;
            const r2 = 255, g2 = 78, b2 = 14;
            const r = Math.round(r1 + (r2 - r1) * p);
            const g = Math.round(g1 + (g2 - g1) * p);
            const b = Math.round(b1 + (b2 - b1) * p);
            rootRef.current.style.backgroundColor = `rgb(${r},${g},${b})`;
          }
        },
      });

      // Parallax inverso del watermark
      if (watermarkRef.current) {
        gsap.to(watermarkRef.current, {
          yPercent: -25,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="impact"
      ref={rootRef}
      className="relative py-32 md:py-48 overflow-hidden transition-colors"
      style={{ backgroundColor: "#1e223d" }}
    >
      {/* Watermark de fondo */}
      <div
        ref={watermarkRef}
        className="absolute inset-0 flex flex-col items-center justify-center z-0 pointer-events-none select-none"
      >
        {[0, 1, 2].map((row) => (
          <p
            key={row}
            className="font-poppins font-black text-[18vw] leading-[0.85] whitespace-nowrap tracking-tighter"
            style={{ color: "#e03d00", opacity: 0.13 }}
          >
            Surreal · Surreal · Surreal
          </p>
        ))}
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center max-w-4xl mx-auto mb-16 md:mb-24"
        >
          <p className="font-mono text-xs md:text-sm tracking-[0.5em] uppercase text-surreal-navy font-bold mb-5">
            · Resultado ·
          </p>
          <h2
            className="relative font-poppins font-black text-5xl md:text-8xl leading-[0.95] tracking-tighter text-surreal-navy"
            style={{
              textShadow:
                "4px 4px 0 rgba(230,213,183,0.55), 2px 2px 0 rgba(255,255,255,0.35)",
            }}
          >
            ¿Qué logra esto
            <br />
            <span className="italic font-light">en el cliente?</span>
          </h2>
          <p className="mt-8 text-lg md:text-2xl text-surreal-navy font-medium max-w-2xl mx-auto leading-snug">
            Sin necesidad de explicarlo de forma explícita, la identidad activa
            una percepción distinta y produce mayor recordación visual.
          </p>
        </motion.div>

        {/* Grid de impactos con imagen central */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center">
          {/* Lado izquierdo - 2 impactos */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              visible: { transition: { staggerChildren: 0.15 } },
            }}
            className="md:col-span-4 space-y-6"
          >
            {impacts.slice(0, 2).map((it, i) => (
              <motion.article
                key={i}
                variants={{
                  hidden: { scale: 0.6, opacity: 0 },
                  visible: { scale: 1, opacity: 1, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
                }}
                className="flex flex-col items-end text-right gap-3 md:gap-4"
              >
                <span className="relative w-16 h-16 rounded-full bg-surreal-navy border-[3px] border-surreal-beige/85 flex items-center justify-center text-surreal-beige shadow-[0_10px_30px_-10px_rgba(0,0,0,0.45)]">
                  <it.Icon size={24} strokeWidth={1.4} />
                  <span
                    aria-hidden
                    className="absolute -inset-1 rounded-full border border-surreal-beige/30"
                  />
                </span>
                <h3 className="font-poppins font-black text-xl md:text-2xl text-surreal-navy max-w-xs leading-tight">
                  {it.title}
                </h3>
                <p className="text-sm md:text-base text-surreal-navy font-medium max-w-xs leading-snug">
                  {it.desc}
                </p>
              </motion.article>
            ))}
          </motion.div>

          {/* Imagen central */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="md:col-span-4 relative aspect-square"
          >
            <div className="absolute inset-0 rounded-full overflow-hidden border-[6px] border-surreal-navy ring-4 ring-surreal-beige/80 ring-offset-2 ring-offset-surreal-orange">
              <Image
                src="https://images.unsplash.com/photo-1531058020387-3be344556be6?q=80&w=900&auto=format&fit=crop"
                alt="Provocación visual"
                fill
                sizes="(min-width: 768px) 30vw, 90vw"
                className="object-cover grayscale contrast-125"
              />
            </div>
            {/* Anillo decorativo punteado */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 rounded-full border border-dashed border-surreal-beige/60 pointer-events-none"
              aria-hidden
            />
            {/* Etiqueta orbital */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-surreal-navy px-4 py-2 rounded-full border border-surreal-beige/70">
              <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-surreal-beige whitespace-nowrap">
                Provocación · Surreal
              </span>
            </div>
          </motion.div>

          {/* Lado derecho - 2 impactos */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
            }}
            className="md:col-span-4 space-y-6"
          >
            {impacts.slice(2).map((it, i) => (
              <motion.article
                key={i}
                variants={{
                  hidden: { scale: 0.6, opacity: 0 },
                  visible: { scale: 1, opacity: 1, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
                }}
                className="flex flex-col items-start text-left gap-3 md:gap-4"
              >
                <span className="relative w-16 h-16 rounded-full bg-surreal-navy border-[3px] border-surreal-beige/85 flex items-center justify-center text-surreal-beige shadow-[0_10px_30px_-10px_rgba(0,0,0,0.45)]">
                  <it.Icon size={24} strokeWidth={1.4} />
                  <span
                    aria-hidden
                    className="absolute -inset-1 rounded-full border border-surreal-beige/30"
                  />
                </span>
                <h3 className="font-poppins font-black text-xl md:text-2xl text-surreal-navy max-w-xs leading-tight">
                  {it.title}
                </h3>
                <p className="text-sm md:text-base text-surreal-navy font-medium max-w-xs leading-snug">
                  {it.desc}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>

        {/* Métricas */}
        <div className="mt-24 md:mt-32 pt-16 border-t border-surreal-navy/20 grid grid-cols-2 md:grid-cols-4 gap-10">
          <Counter target={50} label="Proyectos" suffix="+" />
          <Counter target={12} label="Industrias" />
          <Counter target={98} label="Recordación %" />
          <Counter target={7} label="Premios" />
        </div>
      </div>
    </section>
  );
}
