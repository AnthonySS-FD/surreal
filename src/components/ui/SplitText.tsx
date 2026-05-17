"use client";
import { cn } from "@/lib/utils";

interface SplitTextProps {
  text: string;
  className?: string;
  charClassName?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
}

export default function SplitText({
  text,
  className,
  charClassName,
  as: Tag = "span",
}: SplitTextProps) {
  const words = text.split(" ");
  return (
    <Tag
      className={cn("inline-block", className)}
      aria-label={text}
    >
      {words.map((word, wi) => (
        <span
          key={wi}
          className="inline-block whitespace-nowrap"
          aria-hidden
        >
          {word.split("").map((char, ci) => (
            <span
              key={ci}
              data-split-char
              className={cn(
                "inline-block will-change-transform",
                charClassName
              )}
            >
              {char}
            </span>
          ))}
          {wi < words.length - 1 && (
            <span className="inline-block" aria-hidden>
              &nbsp;
            </span>
          )}
        </span>
      ))}
    </Tag>
  );
}
