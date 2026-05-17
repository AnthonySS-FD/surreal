"use client";

const items = [
  "Impacto Visual",
  "Libertad Creativa",
  "Recordación Emocional",
  "Creatividad Irreverente",
  "Imposible de Confundir",
];

function Track({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center gap-12 px-6"
    >
      {[...items, ...items].map((label, i) => (
        <span
          key={i}
          className="flex items-center gap-12 font-poppins font-black uppercase text-[clamp(2.5rem,7vw,6rem)] leading-none whitespace-nowrap"
        >
          <span className="text-surreal-orange">{label}</span>
          <span className="text-surreal-orange/30">·</span>
        </span>
      ))}
    </div>
  );
}

export default function Ticker() {
  return (
    <section
      aria-label="Pilares de marca"
      className="relative overflow-hidden bg-surreal-dark py-8 md:py-10 border-y border-surreal-orange/15"
    >
      <div className="flex animate-marquee will-change-transform">
        <Track />
        <Track ariaHidden />
      </div>
      {/* Gradiente edges */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-surreal-dark to-transparent pointer-events-none z-10" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-surreal-dark to-transparent pointer-events-none z-10" />
    </section>
  );
}
