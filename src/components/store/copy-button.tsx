"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export function CopyButton({ text, className }: { text: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      data-cursor={copied ? "Copied" : "Copy"}
      aria-label={`Copy ${text}`}
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      }}
      className={`group/copy flex min-h-11 items-center justify-between gap-3 rounded-lg border border-line bg-ink px-4 font-mono text-sm transition-colors hover:border-lime ${className ?? ""}`}
    >
      <span>
        <span className="text-lime">$</span> {text}
      </span>
      <span className="relative grid size-5 place-items-center">
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.svg
              key="check"
              viewBox="0 0 24 24"
              className="size-5 text-lime"
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              initial={{ scale: 0.4, rotate: -30, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.4, opacity: 0 }}
            >
              <motion.path
                d="M4 12l5 5L20 6"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.35 }}
              />
            </motion.svg>
          ) : (
            <motion.svg
              key="copy"
              viewBox="0 0 24 24"
              className="size-4 text-muted group-hover/copy:text-paper"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.4, opacity: 0 }}
            >
              <rect x="9" y="9" width="12" height="12" rx="2" />
              <path d="M5 15V5a2 2 0 0 1 2-2h10" />
            </motion.svg>
          )}
        </AnimatePresence>
      </span>
    </button>
  );
}
