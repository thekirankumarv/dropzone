"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { forwardRef, useState } from "react";
import { Scramble } from "@/components/motion/scramble";
import { CopyButton } from "@/components/store/copy-button";
import { TYPES, typesOf, type Project } from "@/projects";

export const ProjectCard = forwardRef<HTMLElement, { project: Project; index: number }>(function ProjectCard(
  { project, index },
  ref,
) {
  const t = TYPES[project.type];
  const { apk, desktop } = project.links;
  const both = apk && desktop;
  const reduce = useReducedMotion();
  const [hover, setHover] = useState(false);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const spring = { stiffness: 180, damping: 18 };
  const rotateX = useSpring(useTransform(my, [0, 1], [9, -9]), spring);
  const rotateY = useSpring(useTransform(mx, [0, 1], [-9, 9]), spring);
  const iconX = useSpring(useTransform(mx, [0, 1], [-14, 14]), spring);
  const iconY = useSpring(useTransform(my, [0, 1], [-10, 10]), spring);
  const px = useTransform(mx, (v) => `${v * 100}%`);
  const py = useTransform(my, (v) => `${v * 100}%`);
  const border = useMotionTemplate`radial-gradient(320px circle at ${px} ${py}, ${t.color}, transparent 60%)`;
  const sheen = useMotionTemplate`radial-gradient(520px circle at ${px} ${py}, ${t.color}1f, transparent 45%)`;

  return (
    <motion.article
      ref={ref}
      layout
      initial={reduce ? false : { opacity: 0, y: 40, scale: 0.92, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 0.88, filter: "blur(10px)", transition: { duration: 0.22 } }}
      transition={{ type: "spring", stiffness: 240, damping: 24, delay: reduce ? 0 : index * 0.05 }}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <motion.div
        onPointerMove={(e) => {
          if (reduce) return;
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width);
          my.set((e.clientY - r.top) / r.height);
        }}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => {
          setHover(false);
          mx.set(0.5);
          my.set(0.5);
        }}
        style={{ rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY }}
        className="group relative h-full rounded-2xl bg-line p-px"
      >
        <motion.div
          aria-hidden
          className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: border }}
        />
        <div className="relative flex h-full flex-col overflow-hidden rounded-[15px] bg-panel">
          <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-0" style={{ background: sheen }} />

          <div className="grid-paper relative grid h-44 place-items-center overflow-hidden border-b border-line">
            <span
              aria-hidden
              className="absolute -right-2 -bottom-6 font-display text-[110px] leading-none font-extrabold tracking-tighter text-transparent"
              style={{ WebkitTextStroke: `1px ${t.color}55` }}
            >
              <Scramble key={hover ? "h" : "r"} text={t.code} speed={60} />
            </span>
            <motion.div
              style={{ x: iconX, y: iconY }}
              animate={hover && !reduce ? { scale: 1.1, rotate: -6 } : { scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 14 }}
              className="relative grid size-24 place-items-center overflow-hidden rounded-[26px] bg-ink"
            >
              <span
                aria-hidden
                className="absolute inset-0 rounded-[26px]"
                style={{ boxShadow: `inset 0 0 0 1px ${t.color}66, 0 20px 50px -12px ${t.color}88` }}
              />
              {project.icon ? (
                <Image
                  src={project.icon}
                  alt=""
                  width={96}
                  height={96}
                  unoptimized
                  loading="eager"
                  className="size-full object-cover"
                />
              ) : (
                <span className="font-display text-2xl font-extrabold" style={{ color: t.color }}>
                  {t.code}
                </span>
              )}
            </motion.div>
          </div>

          <div className="relative z-10 flex flex-1 flex-col gap-4 p-5">
            <div className="flex items-center justify-between text-xs">
              <span className="flex flex-wrap gap-x-4 gap-y-1">
                {typesOf(project).map((id) => (
                  <span key={id} className="flex items-center gap-2" style={{ color: TYPES[id].color }}>
                    <span
                      className="size-2 rounded-full"
                      style={{ background: TYPES[id].color, boxShadow: `0 0 12px ${TYPES[id].color}` }}
                    />
                    {TYPES[id].label}
                  </span>
                ))}
              </span>
              {!both && (apk ?? desktop ?? project.links.zip ?? project.links.version) && (
                <span className="text-muted">
                  {(apk ?? desktop ?? project.links.zip ?? project.links.version)!.version}
                </span>
              )}
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight">
                <Link
                  href={`/p/${project.slug}`}
                  data-cursor="Open"
                  className="after:absolute after:inset-0 after:z-10"
                >
                  {project.name}
                </Link>
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">{project.tagline}</p>
            </div>
            <div className="relative z-20 mt-auto">
              {desktop ? (
                <div className="grid auto-cols-fr grid-flow-col gap-2">
                  {(
                    [
                      ["Mac", desktop.mac],
                      ["Windows", desktop.windows],
                      ["Android", apk?.url],
                    ] as const
                  ).map(
                    ([os, href]) =>
                      href && (
                        <a
                          key={os}
                          href={href}
                          data-cursor="Get"
                          className="flex min-h-11 items-center justify-between rounded-lg bg-paper px-4 text-sm font-bold text-ink transition-colors hover:bg-lime"
                        >
                          {os} <span aria-hidden>↓</span>
                        </a>
                      ),
                  )}
                </div>
              ) : apk ? (
                <a
                  href={apk.url}
                  data-cursor="Get"
                  className="flex min-h-11 items-center justify-between rounded-lg bg-paper px-4 text-sm font-bold text-ink transition-colors hover:bg-lime"
                >
                  Download APK <span aria-hidden>↓</span>
                </a>
              ) : project.links.zip ? (
                <a
                  href={project.links.zip.url}
                  data-cursor="Get"
                  className="flex min-h-11 items-center justify-between rounded-lg bg-paper px-4 text-sm font-bold text-ink transition-colors hover:bg-lime"
                >
                  Download zip <span aria-hidden>↓</span>
                </a>
              ) : project.links.install ? (
                <CopyButton text={project.links.install[0]} className="w-full" />
              ) : project.links.site ? (
                <a
                  href={project.links.site}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="Visit"
                  className="flex min-h-11 items-center justify-between rounded-lg border border-line px-4 text-sm font-bold transition-colors hover:border-lime hover:bg-lime hover:text-ink"
                >
                  Open site <span aria-hidden>↗</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
});
