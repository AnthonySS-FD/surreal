"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SurrealLogo from "@/components/ui/SurrealLogo";

export default function PageLoader() {
  // Mostrar el loader sólo si esta es la primera carga real de la sesión
  // y la pestaña está visible. Así nunca se queda atascado en preview/background.
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // No volver a mostrar el loader si ya se mostró en esta sesión.
    if (sessionStorage.getItem("surreal-loader-shown") === "1") return;

    // Si la pestaña no está visible (preview headless, background tab),
    // marcar como mostrada y salir sin overlay.
    if (document.visibilityState === "hidden") {
      sessionStorage.setItem("surreal-loader-shown", "1");
      return;
    }

    setLoading(true);
    document.body.style.overflow = "hidden";

    const minDuration = 1600;
    const start = Date.now();

    const interval = window.setInterval(() => {
      const elapsed = Date.now() - start;
      const p = Math.min(elapsed / minDuration, 1);
      setProgress(p);
      if (p >= 1) window.clearInterval(interval);
    }, 40);

    const finish = () => {
      setLoading(false);
      document.body.style.overflow = "";
      sessionStorage.setItem("surreal-loader-shown", "1");
    };

    const timeout = window.setTimeout(finish, minDuration + 200);
    // Hard safety net: cerrar como máximo a los 4 segundos
    const safety = window.setTimeout(finish, 4000);

    // Si la pestaña pasa a oculta antes de terminar, cerrar inmediatamente
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        window.clearInterval(interval);
        window.clearTimeout(timeout);
        window.clearTimeout(safety);
        finish();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
      window.clearTimeout(safety);
      document.removeEventListener("visibilitychange", onVisibility);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] bg-surreal-dark flex flex-col items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <SurrealLogo size="lg" />
          </motion.div>

          <p className="mt-4 font-mono uppercase text-xs tracking-[0.5em] text-surreal-beige/60">
            Agencia Creativa
          </p>

          <div className="relative mt-12 w-[200px] h-px bg-surreal-orange/20 overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-surreal-orange"
              style={{ width: `${progress * 100}%` }}
            />
          </div>

          <p className="mt-4 font-mono text-[10px] tracking-[0.4em] text-surreal-beige/40">
            {Math.round(progress * 100).toString().padStart(3, "0")}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
