"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { TYPES, type Project } from "@/projects";

export function NextProject({ project }: { project: Project }) {
  const color = TYPES[project.type].color;
  return (
    <motion.div initial="rest" whileHover="hover" animate="rest" className="border-t border-line">
      <Link href={`/p/${project.slug}`} data-cursor="Next" className="relative block overflow-hidden">
        <motion.span
          aria-hidden
          className="absolute inset-0 origin-left"
          style={{ background: color }}
          variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        />
        <span className="relative mx-auto flex max-w-[1280px] flex-wrap items-end justify-between gap-4 px-5 py-14 sm:px-8">
          <span className="text-sm text-muted">Next project</span>
          <motion.span
            className="font-display text-[clamp(48px,9vw,140px)] leading-[0.85] font-extrabold tracking-tighter"
            variants={{ rest: { x: 0, color: "#edede6" }, hover: { x: -24, color: "#0b0b0c" } }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            {project.name} →
          </motion.span>
        </span>
      </Link>
    </motion.div>
  );
}
