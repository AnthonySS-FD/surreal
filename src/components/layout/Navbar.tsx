"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import SurrealLogo from "@/components/ui/SurrealLogo";

const links = [
  { label: "Inicio", href: "/" },
  { label: "Manifiesto", href: "/#manifesto" },
  { label: "Servicios", href: "/servicios" },
  { label: "Proceso", href: "/#process" },
  { label: "Trabajos", href: "/trabajos" },
  { label: "Contacto", href: "/contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-[100] transition-all duration-500",
          scrolled
            ? "bg-[rgba(14,15,26,0.85)] backdrop-blur-xl border-b border-surreal-orange/20"
            : "bg-transparent"
        )}
      >
        <nav className="mx-auto max-w-[1600px] flex items-center justify-between px-6 md:px-10 py-5">
          <Link href="#hero" aria-label="Surreal Inicio" className="relative">
            <SurrealLogo size="sm" />
          </Link>

          <ul className="hidden md:flex items-center gap-9">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="group relative inline-block text-[13px] font-normal tracking-[0.18em] uppercase text-surreal-beige hover:text-white transition-colors"
                >
                  {l.label}
                  <span className="absolute left-1/2 -bottom-1 h-px w-0 bg-surreal-orange transition-all duration-500 group-hover:w-full group-hover:left-0" />
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/contacto"
            className="hidden md:inline-flex items-center gap-2 text-xs tracking-[0.25em] uppercase border border-surreal-orange/50 rounded-full px-5 py-2.5 text-surreal-orange hover:bg-surreal-orange hover:text-white transition-all duration-500"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-surreal-orange animate-pulse" />
            Disponible
          </Link>

          <button
            onClick={() => setOpen((s) => !s)}
            className="md:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 z-[110]"
            aria-label="Menú"
            aria-expanded={open}
          >
            <motion.span
              animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className="block w-7 h-px bg-surreal-orange origin-center"
            />
            <motion.span
              animate={open ? { opacity: 0 } : { opacity: 1 }}
              className="block w-7 h-px bg-surreal-orange"
            />
            <motion.span
              animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              className="block w-7 h-px bg-surreal-orange origin-center"
            />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[105] md:hidden bg-surreal-orange flex flex-col items-center justify-center"
          >
            <ul className="flex flex-col items-center gap-7">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 + i * 0.06, duration: 0.5 }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="text-4xl font-black tracking-tight text-white uppercase"
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute bottom-10 text-white/80 italic text-center px-6"
            >
              La creatividad debe sentirse antes de explicarse.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
