"use client";

import { useEffect, useRef } from "react";

export function PressureText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = Array.from(root.querySelectorAll<HTMLSpanElement>("[data-l]"));
    const target = { x: -9999, y: -9999 };
    const cur = { x: -9999, y: -9999 };
    let raf = 0;

    const move = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (cur.x < -9000) Object.assign(cur, target);
    };
    const tick = () => {
      cur.x += (target.x - cur.x) / 8;
      cur.y += (target.y - cur.y) / 8;
      for (const l of letters) {
        const r = l.getBoundingClientRect();
        const d = Math.hypot(cur.x - (r.left + r.width / 2), cur.y - (r.top + r.height / 2));
        const t = Math.max(0, 1 - d / 420);
        l.style.fontVariationSettings = `'wght' ${Math.round(250 + t * 550)}`;
        l.style.transform = `scaleY(${1 + t * 0.25})`;
        l.style.color = t > 0.6 ? "#d4ff3a" : "";
      }
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <p ref={ref} className={className} aria-label={text}>
      {text.split("").map((ch, i) => (
        <span
          key={i}
          data-l
          aria-hidden
          className="inline-block origin-bottom transition-colors duration-300"
          style={{ fontVariationSettings: "'wght' 250" }}
        >
          {ch}
        </span>
      ))}
    </p>
  );
}
