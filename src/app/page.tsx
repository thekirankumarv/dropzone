import Link from "next/link";
import { CountUp } from "@/components/motion/count-up";
import { DotGrid } from "@/components/motion/dot-grid";
import { IconStack } from "@/components/motion/icon-stack";
import { Magnetic } from "@/components/motion/magnetic";
import { Scramble } from "@/components/motion/scramble";
import { SplitHeading } from "@/components/motion/split-heading";
import { VelocityTicker } from "@/components/motion/velocity-ticker";
import { Catalog } from "@/components/store/catalog";
import { SiteFooter } from "@/components/store/site-footer";
import { SITE } from "@/config";
import { getProjects } from "@/lib/projects";
import { TYPES, type TypeId } from "@/projects";

export default async function Home() {
  const projects = await getProjects();
  const types = (Object.keys(TYPES) as TypeId[]).filter((id) => projects.some((p) => p.type === id));

  return (
    <main>
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden">
        <DotGrid className="absolute inset-0 size-full" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink"
        />

        <header className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 py-6 sm:px-8">
          <Link href="/" className="flex items-center gap-3 font-bold">
            <span className="size-3.5 bg-lime" />
            {SITE.name.toLowerCase()}
          </Link>
          <nav className="flex items-center gap-2 text-sm">
            <a href="#projects" className="hidden px-3 py-3 text-muted transition-colors hover:text-paper sm:block">
              Projects
            </a>
            <Magnetic>
              <a
                href={SITE.github}
                target="_blank"
                rel="noreferrer"
                className="block rounded-full border border-line px-4 py-3 transition-colors hover:border-lime"
              >
                GitHub ↗
              </a>
            </Magnetic>
          </nav>
        </header>

        <div className="relative z-10 mx-auto grid w-full max-w-[1280px] flex-1 items-center gap-12 px-5 pt-10 pb-16 sm:px-8 lg:grid-cols-[1fr_440px]">
          <div>
            <p className="mb-7 text-sm text-lime">
              <Scramble text="// index of everything I ship" delay={150} />
            </p>
            <SplitHeading
              text={SITE.tagline}
              className="max-w-[12ch] font-display text-[clamp(52px,8.4vw,128px)] leading-[0.9] font-extrabold tracking-[-0.045em]"
            />
            <p className="mt-8 max-w-md leading-relaxed text-muted">
              Apps, websites, dev tools and more. Filter by type, then download, install or open it from one place.
              <span className="cursor-blink text-lime"> ▍</span>
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Magnetic>
                <a
                  href="#projects"
                  data-cursor="Go"
                  className="block rounded-full bg-lime px-7 py-4 font-bold text-ink"
                >
                  Browse all ↓
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={`#projects`}
                  className="block rounded-full border border-line px-7 py-4 transition-colors hover:border-lime"
                >
                  ⌘K search
                </a>
              </Magnetic>
            </div>
            <dl className="mt-14 flex flex-wrap gap-x-10 gap-y-6">
              {types.map((id) => (
                <div key={id}>
                  <dt className="flex items-center gap-2 text-xs text-muted">
                    <span className="size-1.5 rounded-full" style={{ background: TYPES[id].color }} />
                    {TYPES[id].plural}
                  </dt>
                  <dd className="font-display text-4xl font-extrabold">
                    <CountUp to={projects.filter((p) => p.type === id).length} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="hidden justify-self-center lg:block">
            <IconStack projects={projects.filter((p) => p.icon)} />
          </div>
        </div>
      </section>

      <div className="overflow-hidden">
        <div className="relative -mx-[5%] w-[110%] py-14">
          <VelocityTicker
            items={projects.map((p) => p.name.toUpperCase())}
            className="relative z-10 -rotate-2 bg-lime py-4 font-display text-3xl font-extrabold text-ink sm:text-5xl"
          />
          <VelocityTicker
            items={Object.values(TYPES).map((t) => t.plural)}
            baseVelocity={-2}
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 rotate-2 border-y border-line bg-panel py-3 text-sm tracking-[0.2em] text-muted uppercase"
          />
        </div>
      </div>

      <Catalog projects={projects} />
      <SiteFooter />
    </main>
  );
}
