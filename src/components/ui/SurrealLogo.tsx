"use client";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface SurrealLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "hero";
  variant?: "orange" | "beige" | "navy";
  showTagline?: boolean;
  priority?: boolean;
}

const sizeMap: Record<NonNullable<SurrealLogoProps["size"]>, string> = {
  sm: "h-7 md:h-8",
  md: "h-10 md:h-12",
  lg: "h-16 md:h-20",
  hero: "h-[16vw] max-h-[260px] md:h-[14vw] md:max-h-[280px]",
};

/**
 * Logo Surreal — usa el PNG real con fondo transparente.
 *
 * Variants:
 *   - "orange":  Surreal en NARANJA (sobre fondos navy/oscuros) — default
 *   - "beige":   Surreal en BEIGE   (sobre fondos naranjas/cálidos)
 *   - "navy":    Surreal en NAVY    (sobre fondos beige/claros)
 */
export default function SurrealLogo({
  className,
  size = "md",
  variant = "orange",
  showTagline = false,
  priority = false,
}: SurrealLogoProps) {
  // El nombre del archivo describe el FONDO ORIGINAL del que se removió.
  // → logo-surreal-navy-bg.png viene del logo sobre navy, así que el texto es NARANJA.
  // → logo-surreal-orange-bg.png viene del logo sobre naranja, así que el texto es BEIGE.
  // → logo-surreal-beige-bg.png viene del logo sobre beige, así que el texto es NAVY.
  const src =
    variant === "orange"
      ? "/logo-surreal-navy-bg.png"
      : variant === "beige"
      ? "/logo-surreal-orange-bg.png"
      : "/logo-surreal-beige-bg.png";

  const alt = "Surreal · Agencia Creativa";

  return (
    <span
      className={cn(
        "relative inline-flex items-center select-none",
        sizeMap[size],
        className
      )}
      aria-label={alt}
    >
      {/* Wrapper que mantiene el aspect ratio del logo (≈ 3.3:1) */}
      <span className="relative h-full block" style={{ aspectRatio: "1136 / 351" }}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(min-width: 768px) 400px, 280px"
          className="object-contain object-left"
        />
      </span>
      {showTagline && (
        <span className="sr-only">Agencia Creativa</span>
      )}
    </span>
  );
}

/**
 * Imagotipo / icono breve — la "U" con lengua. Para favicons, badges,
 * watermarks o cualquier lugar donde el logotipo completo sea demasiado.
 */
export function SurrealMark({
  className,
  size = 48,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <span
      className={cn("inline-block relative", className)}
      style={{ width: size, height: size }}
      aria-label="Surreal — imagotipo"
    >
      <Image
        src="/lengua.png"
        alt="Surreal"
        fill
        sizes={`${size}px`}
        className="object-contain"
      />
    </span>
  );
}
