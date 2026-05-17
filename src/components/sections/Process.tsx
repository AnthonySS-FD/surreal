"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const steps = [
  {
    n: "01",
    title: "Escuchar",
    desc: "Entendemos tu mundo antes de diseñar el nuestro. Ningún brief es suficiente — necesitamos saber lo que no escribiste.",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1200&auto=format&fit=crop",
    keyword: "Investigación · Inmersión · Empatía",
  },
  {
    n: "02",
    title: "Explorar",
    desc: "Rompemos esquemas. Probamos lo que otros evitan. La experimentación no es un lujo, es nuestro método.",
    image:
      "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=1200&auto=format&fit=crop",
    keyword: "Concept · Riesgo · Iteración",
  },
  {
    n: "03",
    title: "Construir",
    desc: "Cada pixel tiene intención. Nada es decoración. Lo que no suma, no existe en nuestro trabajo.",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1200&auto=format&fit=crop",
    keyword: "Diseño · Precisión · Sistema",
  },
  {
    n: "04",
    title: "Impactar",
    desc: "El resultado no se explica. Se siente. Cuando tu cliente lo ve, sabe que es diferente.",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop",
    keyword: "Lanzamiento · Reacción · Memoria",
  },
];

export default function Process() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const sections = gsap.utils.toArray<HTMLElement>(".process-step");
        const total = sections.length;

        gsap.to(sections, {
          xPercent: -100 * (total - 1),
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            pin: true,
            scrub: 1,
            snap: {
              snapTo: 1 / (total - 1),
              duration: { min: 0.2, max: 0.6 },
              delay: 0,
              ease: "power1.inOut",
            },
            end: () => `+=${window.innerHeight * (total - 0.5)}`,
          },
        });

        gsap.to(progressRef.current, {
          scaleX: 1,
          transformOrigin: "left center",
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: () => `+=${window.innerHeight * (total - 0.5)}`,
            scrub: true,
            onUpdate: (self) => {
              if (counterRef.current) {
                const idx = Math.min(
                  Math.floor(self.progress * total),
                  total - 1
                );
                counterRef.current.textContent = String(idx + 1).padStart(
                  2,
                  "0"
                );
              }
            },
          },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={rootRef}
      className="relative bg-surreal-dark text-white overflow-hidden"
    >
      {/* Header sticky */}
      <div className="absolute top-0 left-0 right-0 z-30 px-6 md:px-12 pt-8 md:pt-10 pointer-events-none">
        <div className="flex items-start justify-between gap-6 flex-wrap">
          <div className="bg-surreal-dark/70 backdrop-blur-md rounded-2xl px-5 py-3 border border-white/10 pointer-events-auto">
            <p className="font-mono text-[10px] tracking-[0.5em] uppercase text-surreal-orange mb-1.5">
              · Proceso ·
            </p>
            <h2 className="font-poppins font-black text-2xl md:text-4xl tracking-tight leading-none">
              Cómo trabajamos
            </h2>
          </div>
        </div>
      </div>

      {/* Mobile fallback */}
      <div className="md:hidden px-6 py-24 space-y-16">
        {steps.map((s) => (
          <article key={s.n} className="flex flex-col gap-5">
            <span className="font-poppins font-black text-[18vw] leading-none text-surreal-orange/15">
              {s.n}
            </span>
            <h3 className="font-poppins font-black text-4xl uppercase tracking-tight">
              {s.title}
            </h3>
            <div className="aspect-[4/3] relative rounded-2xl overflow-hidden">
              <Image
                src={s.image}
                alt={s.title}
                fill
                sizes="100vw"
                className="object-cover grayscale"
              />
            </div>
            <p className="text-surreal-beige/85 text-base leading-relaxed">
              {s.desc}
            </p>
            <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-surreal-orange">
              {s.keyword}
            </p>
          </article>
        ))}
      </div>

      {/* Desktop horizontal scroll */}
      <div
        ref={trackRef}
        className="hidden md:flex w-[400vw] h-screen"
        aria-hidden={false}
      >
        {steps.map((s, i) => (
          <article
            key={s.n}
            className="process-step relative w-screen h-screen shrink-0 flex items-center justify-center px-16 pt-32 pb-16"
          >
            {/* Número gigante de fondo */}
            <span
              aria-hidden
              className="absolute font-poppins font-black text-[40vw] leading-none text-surreal-orange/[0.04] top-1/2 -translate-y-1/2 right-[5vw] select-none pointer-events-none"
            >
              {s.n}
            </span>

            <div className="relative grid grid-cols-12 gap-12 items-center max-w-[1500px] w-full">
              {/* Imagen asimétrica */}
              <div
                className={`col-span-5 ${
                  i % 2 === 0 ? "order-1" : "order-2 col-start-8"
                }`}
              >
                <div className="relative aspect-[4/5] max-h-[68vh] mx-auto rounded-2xl overflow-hidden border border-surreal-orange/20">
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes="40vw"
                    className="object-cover grayscale contrast-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-surreal-dark/60" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/70">
                      {s.keyword}
                    </span>
                  </div>
                </div>
              </div>

              <div
                className={`col-span-6 ${
                  i % 2 === 0 ? "order-2" : "order-1 col-start-1"
                }`}
              >
                <div className="flex items-center gap-4 mb-6">
                  <span className="font-poppins font-black text-7xl text-surreal-orange leading-none">
                    {s.n}
                  </span>
                  <span className="h-px flex-1 bg-surreal-orange/40" />
                  <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-surreal-beige/50">
                    Paso 0{i + 1}
                  </span>
                </div>
                <h3 className="font-poppins font-black text-[clamp(3rem,8vw,7rem)] leading-[0.95] uppercase tracking-tighter mb-8">
                  {s.title}
                </h3>
                <p className="text-lg md:text-xl text-surreal-beige/90 leading-relaxed max-w-lg font-light">
                  {s.desc}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Barra de progreso */}
      <div className="hidden md:block absolute bottom-0 left-0 right-0 z-30">
        <div className="flex items-center gap-4 px-12 pb-8">
          <span
            ref={counterRef}
            className="font-mono text-xs tracking-[0.3em] text-surreal-orange"
          >
            01
          </span>
          <div className="flex-1 h-px bg-white/10 relative overflow-hidden">
            <div
              ref={progressRef}
              className="absolute inset-0 bg-surreal-orange origin-left"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
          <span className="font-mono text-xs tracking-[0.3em] text-surreal-beige/40">
            04
          </span>
        </div>
      </div>
    </section>
  );
}
