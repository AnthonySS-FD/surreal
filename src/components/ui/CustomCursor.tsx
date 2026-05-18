"use client";
import { useEffect, useRef } from "react";

const BRAND_COLORS = ["#ff4e0e", "#e6d5b7", "#ffffff", "#cc3d0b"];
const TRAIL_COUNT = 6;

function hexToRgb(hex: string) {
  const h = hex.replace("#", "");
  return {
    r: parseInt(h.substring(0, 2), 16),
    g: parseInt(h.substring(2, 4), 16),
    b: parseInt(h.substring(4, 6), 16),
  };
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function blend(c1: { r: number; g: number; b: number }, c2: typeof c1, t: number) {
  return {
    r: Math.round(lerp(c1.r, c2.r, t)),
    g: Math.round(lerp(c1.g, c2.g, t)),
    b: Math.round(lerp(c1.b, c2.b, t)),
  };
}

export default function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Sólo desactivar en dispositivos puramente táctiles (móviles/tablets).
    // Muchos laptops tienen pantalla táctil pero también mouse — ahí SÍ
    // queremos el cursor custom. Usamos matchMedia que coincide con el
    // mismo CSS que oculta el cursor nativo.
    const coarseOnly = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    if (coarseOnly) return;

    const palette = BRAND_COLORS.map(hexToRgb);

    // Empezar en el centro de la pantalla para que el cursor siempre
    // sea visible — incluso si el usuario aún no ha movido el mouse.
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let dotX = mouseX;
    let dotY = mouseY;
    const trail = Array.from({ length: TRAIL_COUNT }, () => ({ x: mouseX, y: mouseY }));

    let raf = 0;
    let last = performance.now();
    let colorPhase = 0;
    let hovering = false;
    const cycleDuration = 2800; // ms entre colores

    // Hacer visible inmediatamente
    if (rootRef.current) {
      rootRef.current.style.opacity = "1";
    }

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;

      // Movimiento principal: dot sigue casi sin lag
      dotX += (mouseX - dotX) * 0.45;
      dotY += (mouseY - dotY) * 0.45;

      // La estela: cada punto sigue al anterior con un poco de lag
      trail[0].x += (dotX - trail[0].x) * 0.35;
      trail[0].y += (dotY - trail[0].y) * 0.35;
      for (let i = 1; i < trail.length; i++) {
        trail[i].x += (trail[i - 1].x - trail[i].x) * 0.32;
        trail[i].y += (trail[i - 1].y - trail[i].y) * 0.32;
      }

      // Color que rota continuamente
      colorPhase += dt / cycleDuration;
      if (colorPhase >= palette.length) colorPhase -= palette.length;

      const colorAt = (offset: number) => {
        let p = colorPhase + offset;
        while (p < 0) p += palette.length;
        while (p >= palette.length) p -= palette.length;
        const idx = Math.floor(p);
        const next = (idx + 1) % palette.length;
        const t = p - idx;
        return blend(palette[idx], palette[next], t);
      };

      const dotColor = colorAt(0);
      const dotColorStr = `rgb(${dotColor.r}, ${dotColor.g}, ${dotColor.b})`;

      if (dotRef.current) {
        const size = hovering ? 22 : 12;
        dotRef.current.style.transform = `translate3d(${dotX - size / 2}px, ${
          dotY - size / 2
        }px, 0)`;
        dotRef.current.style.width = `${size}px`;
        dotRef.current.style.height = `${size}px`;
        dotRef.current.style.backgroundColor = dotColorStr;
        dotRef.current.style.boxShadow = `0 0 24px ${dotColorStr}, 0 0 8px ${dotColorStr}`;
      }

      // Cada partícula de la estela tiene su color desfasado y se desvanece
      trailRefs.current.forEach((el, i) => {
        if (!el) return;
        const c = colorAt(-(i + 1) * 0.18);
        const size = hovering
          ? Math.max(6, 16 - i * 1.6)
          : Math.max(4, 10 - i * 1.1);
        const opacity = Math.max(0, 0.55 - i * 0.085);
        el.style.transform = `translate3d(${trail[i].x - size / 2}px, ${
          trail[i].y - size / 2
        }px, 0)`;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.backgroundColor = `rgba(${c.r}, ${c.g}, ${c.b}, ${opacity})`;
      });

      raf = requestAnimationFrame(animate);
    };

    const onEnter = () => {
      hovering = true;
    };
    const onLeave = () => {
      hovering = false;
    };

    const attachListeners = () => {
      const interactives = document.querySelectorAll<HTMLElement>(
        'a, button, input, textarea, select, [data-cursor-expand], [role="button"]'
      );
      interactives.forEach((el) => {
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
      });
      return interactives;
    };

    window.addEventListener("mousemove", handleMove);
    raf = requestAnimationFrame(animate);
    let interactives = attachListeners();

    const observer = new MutationObserver(() => {
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
      interactives = attachListeners();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(raf);
      observer.disconnect();
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden
      style={{ opacity: 0, transition: "opacity 0.2s ease" }}
    >
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            trailRefs.current[i] = el;
          }}
          className="surreal-cursor-particle"
        />
      ))}
      <div ref={dotRef} className="surreal-cursor-dot" />
    </div>
  );
}
