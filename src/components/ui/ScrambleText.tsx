"use client";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*";

interface ScrambleTextProps {
  text: string;
  trigger?: boolean;
  speed?: number;
  iterationsPerChar?: number;
  className?: string;
  as?: "h1" | "h2" | "h3" | "span" | "div" | "p";
}

export default function ScrambleText({
  text,
  trigger = true,
  speed = 40,
  iterationsPerChar = 8,
  className,
  as: Tag = "span",
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text.replace(/\S/g, " "));
  const rafRef = useRef<number | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!trigger || startedRef.current) return;
    startedRef.current = true;

    let revealedIndex = 0;
    let iter = 0;
    let lastTick = performance.now();

    const tick = (now: number) => {
      const delta = now - lastTick;
      if (delta >= speed) {
        lastTick = now;
        const chars = text.split("").map((c, i) => {
          if (i < revealedIndex || c === " ") return c;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        });
        setDisplay(chars.join(""));
        iter += 1;
        if (iter >= iterationsPerChar) {
          iter = 0;
          revealedIndex += 1;
        }
        if (revealedIndex > text.length) {
          setDisplay(text);
          return;
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [trigger, text, speed, iterationsPerChar]);

  return (
    <Tag className={cn("font-mono", className)} aria-label={text}>
      <span aria-hidden>{display}</span>
    </Tag>
  );
}
