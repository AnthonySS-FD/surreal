"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface LenguaMarkProps {
  className?: string;
  size?: number;
  rotate?: boolean;
  bobbing?: boolean;
  /** Esconde el fondo naranja con mix-blend-multiply para verse sobre fondos claros */
  variant?: "default" | "stamp" | "ghost";
}

/**
 * Imagotipo de Surreal — la "lengua" del manual de marca.
 * Útil como sello decorativo flotante, sticker en esquinas, o acento creativo.
 */
export default function LenguaMark({
  className,
  size = 80,
  rotate = false,
  bobbing = false,
  variant = "default",
}: LenguaMarkProps) {
  const inner = (
    <Image
      src="/lengua.png"
      alt="Imagotipo Surreal"
      width={size}
      height={size}
      className={cn(
        "block",
        variant === "ghost" && "mix-blend-screen opacity-90",
        variant === "stamp" && "drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
      )}
      style={{ width: size, height: "auto" }}
      priority={false}
    />
  );

  if (rotate) {
    return (
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        className={cn("inline-block select-none pointer-events-none", className)}
      >
        {inner}
      </motion.div>
    );
  }

  if (bobbing) {
    return (
      <motion.div
        animate={{ y: [-4, 4, -4], rotate: [-3, 3, -3] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className={cn("inline-block select-none pointer-events-none", className)}
      >
        {inner}
      </motion.div>
    );
  }

  return (
    <span className={cn("inline-block select-none pointer-events-none", className)}>
      {inner}
    </span>
  );
}
