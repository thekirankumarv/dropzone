"use client";

import { motion, useReducedMotion } from "motion/react";

export function SplitHeading({ text, className }: { text: string; className?: string }) {
  const reduce = useReducedMotion();
  let n = 0;

  return (
    <h1 className={className} aria-label={text}>
      {text.split(" ").map((word, w) => (
        <span key={w} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom whitespace-nowrap">
          {word.split("").map((ch) => {
            const i = n++;
            return (
              <motion.span
                key={i}
                className="inline-block will-change-transform"
                initial={reduce ? false : { y: "110%", rotate: 12, opacity: 0 }}
                animate={{ y: 0, rotate: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 180, damping: 18, delay: 0.25 + i * 0.03 }}
                whileHover={
                  reduce
                    ? undefined
                    : { y: "-12%", color: "#d4ff3a", transition: { type: "spring", stiffness: 500, damping: 12 } }
                }
              >
                {ch}
              </motion.span>
            );
          })}
          {w < text.split(" ").length - 1 && <span className="inline-block w-[0.25em]" />}
        </span>
      ))}
    </h1>
  );
}
