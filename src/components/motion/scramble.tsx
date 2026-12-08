"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const GLYPHS = "!<>-_\\/[]{}=+*^?#01ABCDEFGHJKLMNPQRSTUVWXYZ";

export function Scramble({
  text,
  className,
  speed = 28,
  delay = 0,
  onHover = false,
}: {
  text: string;
  className?: string;
  speed?: number;
  delay?: number;
  onHover?: boolean;
}) {
  const [out, setOut] = useState(text);
  const frame = useRef(0);

  const run = useCallback(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cancelAnimationFrame(frame.current);
    const start = performance.now();
    const tick = (now: number) => {
      const done = Math.floor((now - start) / speed);
      setOut(
        text
          .split("")
          .map((ch, i) => (ch === " " || i < done ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(""),
      );
      if (done < text.length) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, [text, speed]);

  useEffect(() => {
    const t = setTimeout(run, delay);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(frame.current);
    };
  }, [run, delay]);

  return (
    <span className={className} onPointerEnter={onHover ? run : undefined}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>{out}</span>
    </span>
  );
}
