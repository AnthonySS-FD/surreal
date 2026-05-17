"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";

/**
 * Wrapper que hace que cada sección entre desde abajo como una "card" que se
 * superpone sobre la anterior. Combinado con un Hero sticky de fondo y cada
 * sección con su propio background opaco, da el efecto de stacking cards al
 * scrollear.
 */
export default function StackReveal({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ y: 80, opacity: 0.55 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative will-change-transform"
    >
      {children}
    </motion.div>
  );
}
