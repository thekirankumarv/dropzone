"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useRef } from "react";

export function ShotStrip({ shots, kind, name }: { shots: string[]; kind: "phone" | "wide"; name: string }) {
  const bounds = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const phone = kind === "phone";

  return (
    <div ref={bounds} className="overflow-hidden" data-cursor="Drag">
      <motion.div
        drag={reduce ? false : "x"}
        dragConstraints={bounds}
        dragElastic={0.12}
        className="flex w-max cursor-grab gap-5 px-5 active:cursor-grabbing sm:px-8"
      >
        {shots.map((src, i) => (
          <motion.figure
            key={src}
            initial={reduce ? false : { opacity: 0, y: 80, rotate: i % 2 ? 4 : -4 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ type: "spring", stiffness: 120, damping: 18, delay: i * 0.08 }}
            whileHover={{ y: -10, transition: { type: "spring", stiffness: 300, damping: 18 } }}
            className={`relative shrink-0 overflow-hidden border border-line bg-panel shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] ${
              phone ? "w-[230px] rounded-[34px] p-2 sm:w-[260px]" : "w-[min(82vw,760px)] rounded-2xl p-1.5"
            }`}
          >
            {src.endsWith(".mp4") ? (
              <video
                src={src}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={`${name} demo`}
                className={`h-auto w-full select-none ${phone ? "rounded-[26px]" : "rounded-xl"}`}
              />
            ) : (
              <Image
                src={src}
                alt={`${name} screenshot ${i + 1}`}
                width={phone ? 540 : 1440}
                height={phone ? 1170 : 900}
                draggable={false}
                sizes={phone ? "260px" : "760px"}
                className={`h-auto w-full select-none ${phone ? "rounded-[26px]" : "rounded-xl"}`}
              />
            )}
          </motion.figure>
        ))}
      </motion.div>
    </div>
  );
}
