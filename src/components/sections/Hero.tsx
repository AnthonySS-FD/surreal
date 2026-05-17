"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import SurrealLogo from "@/components/ui/SurrealLogo";
import MagneticButton from "@/components/ui/MagneticButton";
import LenguaMark from "@/components/ui/LenguaMark";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => null,
});

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const TAGLINE = "La creatividad debe sentirse antes de explicarse.";

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const [typed, setTyped] = useState("");
  const [startTyping, setStartTyping] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax del bombillo decorativo
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.to(imageRef.current, {
          yPercent: 22,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      // Activar typewriter después de la entrada del logo
      const timer = setTimeout(() => setStartTyping(true), 2400);
      return () => clearTimeout(timer);
    }, rootRef);
    return () => ctx.revert();
  }, []);

  // Typewriter
  useEffect(() => {
    if (!startTyping) return;
    let i = 0;
    const id = setInterval(() => {
      setTyped(TAGLINE.slice(0, i));
      i += 1;
      if (i > TAGLINE.length) clearInterval(id);
    }, 38);
    return () => clearInterval(id);
  }, [startTyping]);

  return (
    <section
      ref={rootRef}
      id="hero"
      className="relative w-full h-[100svh] min-h-[700px] overflow-hidden bg-surreal-navy"
    >
      {/* Capa 0 — Escena Three.js */}
      <div className="absolute inset-0 z-0">
        <HeroScene />
      </div>

      {/* Capa 1 — Imagen de marca con parallax (bombillo · mano · llama) */}
      <div
        ref={imageRef}
        className="absolute right-[-6vw] md:right-[2vw] top-1/2 -translate-y-1/2 z-[1] w-[80vw] md:w-[42vw] aspect-[3/4] pointer-events-none"
      >
        <Image
          src="/bombillo-surreal.png"
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 42vw, 80vw"
          className="object-contain opacity-20 md:opacity-30 mix-blend-screen"
        />
      </div>

      {/* Vignette */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 35%, rgba(13,15,26,0.88) 100%)",
        }}
      />

      {/* Decoración: círculo orgánico naranja */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.18 }}
        transition={{ duration: 2.2, delay: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="absolute z-[2] right-[-12vw] top-[10vh] w-[42vw] h-[42vw] rounded-full bg-surreal-orange blur-3xl"
      />
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.1 }}
        transition={{ duration: 2.2, delay: 1.8 }}
        className="absolute z-[2] left-[-8vw] bottom-[-10vh] w-[32vw] h-[32vw] rounded-full bg-surreal-beige blur-3xl"
      />

      {/* Lenguas decorativas flotantes */}
      <div className="absolute top-28 left-6 md:left-16 z-[3] opacity-90 pointer-events-none">
        <LenguaMark size={90} bobbing variant="stamp" />
      </div>
      <div className="absolute bottom-24 right-6 md:right-20 z-[3] opacity-80 pointer-events-none hidden md:block">
        <LenguaMark size={80} rotate variant="stamp" />
      </div>

      {/* Capa 2 — Contenido */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
        {/* Etiqueta superior */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.8 }}
          className="absolute top-32 md:top-36 inset-x-0 flex items-center justify-center gap-3"
        >
          <span className="h-px w-12 bg-surreal-orange" />
          <span className="font-mono text-xs tracking-[0.5em] uppercase text-surreal-beige">
            Est. 2025 · Lima, Perú
          </span>
          <span className="h-px w-12 bg-surreal-orange" />
        </motion.div>

        <motion.div
          ref={logoRef}
          initial={{ y: 60, opacity: 0, scale: 0.92 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-12"
        >
          <SurrealLogo size="hero" priority />
        </motion.div>

        <p className="mt-10 max-w-[700px] text-center text-lg md:text-xl italic text-white font-light min-h-[3rem] px-4 leading-snug">
          {typed}
          {startTyping && typed.length < TAGLINE.length && (
            <span className="inline-block w-[2px] h-5 bg-surreal-orange ml-1 align-middle animate-pulse" />
          )}
        </p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.4, duration: 0.8 }}
          className="mt-10"
        >
          <MagneticButton>
            <a
              href="#manifesto"
              data-cursor-expand
              className="group relative inline-flex items-center gap-3 rounded-full bg-surreal-orange px-12 py-5 text-white font-bold tracking-[0.18em] text-xs uppercase overflow-hidden transition-all duration-500 hover:bg-white hover:text-surreal-orange"
            >
              <span className="relative z-10">Descubrir Surreal</span>
              <ArrowDown
                size={16}
                className="relative z-10 -rotate-45 transition-transform duration-500 group-hover:rotate-0 group-hover:translate-y-0.5"
              />
            </a>
          </MagneticButton>
        </motion.div>
      </div>

    </section>
  );
}
