"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ProjectCard } from "@/components/store/project-card";
import { RollNumber } from "@/components/store/roll-number";
import { TYPES, typesOf, type Project, type TypeId } from "@/projects";

type Filter = "all" | TypeId;

export function Catalog({ projects }: { projects: Project[] }) {
  const types = (Object.keys(TYPES) as TypeId[]).filter((id) => projects.some((p) => typesOf(p).includes(id)));
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const search = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const t = new URLSearchParams(location.search).get("type") as TypeId | null;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- URL is only readable after hydration
    if (t && types.includes(t)) setFilter(t);
    const key = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest("input, textarea");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        search.current?.focus();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const choose = (f: Filter) => {
    setFilter(f);
    const url = new URL(location.href);
    if (f === "all") url.searchParams.delete("type");
    else url.searchParams.set("type", f);
    history.replaceState(null, "", url);
  };

  const q = query.trim().toLowerCase();
  const shown = projects.filter(
    (p) =>
      (filter === "all" || typesOf(p).includes(filter)) &&
      (!q || [p.name, p.tagline, ...typesOf(p).map((id) => TYPES[id].label)].join(" ").toLowerCase().includes(q)),
  );
  const chips: { id: Filter; label: string; color?: string; count: number }[] = [
    { id: "all", label: "All", count: projects.length },
    ...types.map((id) => ({
      id,
      label: TYPES[id].plural,
      color: TYPES[id].color,
      count: projects.filter((p) => typesOf(p).includes(id)).length,
    })),
  ];

  return (
    <section id="projects" className="mx-auto max-w-[1280px] scroll-mt-8 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-display text-5xl font-extrabold tracking-tighter sm:text-7xl">
          The shelf <span className="text-lime">/</span> <RollNumber value={shown.length} className="text-muted" />
        </h2>
        <label className="flex min-h-12 w-full items-center gap-3 rounded-full border border-line bg-panel px-5 transition-colors focus-within:border-lime sm:w-80">
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            className="size-4 shrink-0 text-muted"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={search}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="grep projects…"
            aria-label="Search projects"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
          />
          <kbd className="rounded border border-line px-1.5 text-[11px] text-muted">⌘K</kbd>
        </label>
      </div>

      <LayoutGroup>
        <div role="tablist" aria-label="Filter by type" className="mb-10 flex flex-wrap gap-2">
          {chips.map((c) => {
            const active = filter === c.id;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={active}
                onClick={() => choose(c.id)}
                className={`relative flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm transition-colors ${
                  active ? "border-transparent text-ink" : "border-line text-paper hover:border-white/30"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="chip"
                    className="absolute inset-0 rounded-full bg-lime"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                {c.color && (
                  <span
                    className="relative size-2 rounded-full"
                    style={{ background: c.color, boxShadow: active ? "0 0 0 2px #0b0b0c" : `0 0 10px ${c.color}` }}
                  />
                )}
                <span className="relative">{c.label}</span>
                <span className="relative opacity-60">
                  <RollNumber value={c.count} />
                </span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>

      <AnimatePresence>
        {shown.length === 0 && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="py-16 text-center text-muted"
          >
            No match for “{query}”.{" "}
            <button
              className="text-lime underline"
              onClick={() => {
                setQuery("");
                choose("all");
              }}
            >
              Reset
            </button>
          </motion.p>
        )}
      </AnimatePresence>
    </section>
  );
}
