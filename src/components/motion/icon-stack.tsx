"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { TYPES, type Project } from "@/projects";

const SPOTS = [
  { left: "8%", top: "6%", rotate: -12 },
  { left: "52%", top: "0%", rotate: 9 },
  { left: "62%", top: "40%", rotate: -6 },
  { left: "22%", top: "44%", rotate: 14 },
  { left: "0%", top: "70%", rotate: -16 },
  { left: "46%", top: "74%", rotate: 6 },
];

export function IconStack({ projects }: { projects: Project[] }) {
  const box = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // A drag ends with a click on the link; swallow it so dragging doesn't navigate.
  const dragged = useRef(false);

  return (
    <div ref={box} className="relative h-[420px] w-[440px]">
      {projects.slice(0, SPOTS.length).map((p, i) => {
        const s = SPOTS[i];
        const color = TYPES[p.type].color;
        return (
          <motion.div
            key={p.slug}
            className="absolute"
            style={{ left: s.left, top: s.top }}
            initial={reduce ? false : { opacity: 0, scale: 0.4, rotate: s.rotate - 40 }}
            animate={{ opacity: 1, scale: 1, rotate: s.rotate }}
            transition={{ type: "spring", stiffness: 140, damping: 14, delay: 0.6 + i * 0.09 }}
          >
            <motion.div
              animate={reduce ? undefined : { y: [0, -14, 0] }}
              transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }}
            >
              <motion.div
                drag={!reduce}
                dragConstraints={box}
                dragSnapToOrigin
                dragElastic={0.6}
                onPointerDown={() => (dragged.current = false)}
                onDragStart={() => (dragged.current = true)}
                whileHover={{ scale: 1.08, rotate: -s.rotate / 2 }}
                whileDrag={{ scale: 1.15, zIndex: 20, cursor: "grabbing" }}
                className="cursor-grab"
                data-cursor="Drag"
              >
                <Link
                  href={`/p/${p.slug}`}
                  onClick={(e) => dragged.current && e.preventDefault()}
                  draggable={false}
                  aria-label={p.name}
                  className="relative grid size-[120px] place-items-center overflow-hidden rounded-[32px] border border-white/10 bg-panel shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]"
                  style={{ boxShadow: `0 0 0 1px ${color}33, 0 30px 60px -24px ${color}55` }}
                >
                  {p.icon ? (
                    <Image
                      src={p.icon}
                      alt=""
                      width={120}
                      height={120}
                      unoptimized
                      loading="eager"
                      draggable={false}
                      className="size-full object-cover"
                    />
                  ) : (
                    <span className="font-display text-3xl font-extrabold" style={{ color }}>
                      {TYPES[p.type].code}
                    </span>
                  )}
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
