import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Magnetic } from "@/components/motion/magnetic";
import { Reveal } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";
import { CopyButton } from "@/components/store/copy-button";
import { NextProject } from "@/components/store/next-project";
import { ShotStrip } from "@/components/store/shot-strip";
import { SiteFooter } from "@/components/store/site-footer";
import { SITE } from "@/config";
import { getProject } from "@/lib/projects";
import { PROJECTS, TYPES, typesOf, type TypeId } from "@/projects";

const releasesUrl = (repo: string) => `https://github.com/${repo}/releases`;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/p/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((x) => x.slug === slug);
  return project ? { title: project.name, description: project.tagline } : {};
}

export default function ProjectPage({ params }: PageProps<"/p/[slug]">) {
  return (
    <Suspense fallback={<main className="min-h-screen" />}>
      <ProjectDetail params={params} />
    </Suspense>
  );
}

function TypeLabel({ id }: { id: TypeId }) {
  const { color, label } = TYPES[id];
  return (
    <span className="flex items-center gap-2" style={{ color }}>
      <span className="size-2 rounded-full" style={{ background: color, boxShadow: `0 0 12px ${color}` }} />
      {label}
    </span>
  );
}

async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const found = await getProject(slug);
  if (!found) notFound();
  const { project: p, next } = found;
  const t = TYPES[p.type];
  const { apk, desktop, zip, install, site, github, npm, pypi, version } = p.links;
  const extra = [
    site && (apk || desktop) ? ["Website", site] : null,
    github ? ["GitHub", github] : null,
    npm ? ["npm", npm] : null,
    pypi ? ["PyPI", pypi] : null,
    ...(apk && desktop
      ? [
          ["Mac releases", releasesUrl(desktop.repo)],
          ["Android releases", releasesUrl(apk.repo)],
        ]
      : apk || desktop || zip
        ? [["All releases", releasesUrl((apk ?? desktop ?? zip)!.repo)]]
        : []),
  ].filter(Boolean) as [string, string][];

  return (
    <main>
      <header className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 py-6 sm:px-8">
        <Magnetic>
          <Link
            href="/#projects"
            className="block rounded-full border border-line px-4 py-3 text-sm transition-colors hover:border-lime"
          >
            ← {SITE.name.toLowerCase()}
          </Link>
        </Magnetic>
        <span className="flex flex-wrap justify-end gap-x-5 gap-y-1 text-sm">
          {typesOf(p).map((id) => (
            <TypeLabel key={id} id={id} />
          ))}
        </span>
      </header>

      <section className="relative mx-auto grid max-w-[1280px] gap-12 px-5 pt-10 pb-20 sm:px-8 lg:grid-cols-[1fr_420px] lg:items-end">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-0 size-[520px] rounded-full opacity-25 blur-[120px]"
          style={{ background: t.color }}
        />
        <div className="relative">
          <Reveal>
            <div
              className="grid size-28 place-items-center overflow-hidden rounded-[30px] border border-line bg-panel sm:size-36 sm:rounded-[38px]"
              style={{ boxShadow: `0 30px 80px -20px ${t.color}88` }}
            >
              {p.icon ? (
                <Image
                  src={p.icon}
                  alt=""
                  width={144}
                  height={144}
                  unoptimized
                  priority
                  className="size-full object-cover"
                />
              ) : (
                <span className="font-display text-4xl font-extrabold" style={{ color: t.color }}>
                  {t.code}
                </span>
              )}
            </div>
          </Reveal>
          <SplitHeading
            text={p.name}
            className="mt-8 font-display text-[clamp(56px,9vw,150px)] leading-[0.85] font-extrabold tracking-[-0.05em]"
          />
          <Reveal delay={0.3}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{p.tagline}</p>
          </Reveal>
        </div>

        <Reveal delay={0.4} className="relative">
          <div className="rounded-2xl border border-line bg-panel p-6">
            <p className="mb-5 text-xs tracking-[0.2em] text-muted uppercase">
              {apk || desktop || zip ? "Install" : install ? "Run it" : "Open"}
              {version && !(apk || desktop || zip) && ` · ${version.version}`}
            </p>
            {desktop && (
              <>
                <div className="space-y-3">
                  {(
                    [
                      ["Download for Mac", desktop.mac],
                      ["Download for Windows", desktop.windows],
                    ] as const
                  ).map(
                    ([label, href]) =>
                      href && (
                        <Magnetic key={label} className="block" strength={0.15}>
                          <a
                            href={href}
                            data-cursor="Get"
                            className="flex min-h-14 items-center justify-between rounded-xl bg-lime px-5 font-bold text-ink"
                          >
                            {label} <span className="font-normal">{desktop.version} ↓</span>
                          </a>
                        </Magnetic>
                      ),
                  )}
                </div>
                {desktop.unlock ? (
                  <ol className="mt-5 space-y-2 text-sm text-muted">
                    <li>
                      <span className="text-lime">01</span> Open the zip and drag {p.name} to Applications.
                    </li>
                    <li>
                      <span className="text-lime">02</span> Not notarized yet, so run this once in Terminal, then open
                      it.
                      <CopyButton text={desktop.unlock} className="mt-2 w-full py-2 text-left text-paper" />
                    </li>
                  </ol>
                ) : (
                  <ol className="mt-5 space-y-2 text-sm text-muted">
                    <li>
                      <span className="text-lime">01</span> Mac: open the .dmg and drag the app to Applications.
                    </li>
                    <li>
                      <span className="text-lime">02</span> Not notarized yet, so open it once, then System Settings,
                      Privacy &amp; Security, Open Anyway.
                    </li>
                    <li>
                      <span className="text-lime">03</span> Windows: run the setup .exe. If SmartScreen shows, click
                      More info, Run anyway.
                    </li>
                  </ol>
                )}
              </>
            )}
            {apk && (
              <>
                <Magnetic className={desktop ? "mt-6 block" : "block"} strength={0.15}>
                  <a
                    href={apk.url}
                    data-cursor="Get"
                    className="flex min-h-14 items-center justify-between rounded-xl bg-lime px-5 font-bold text-ink"
                  >
                    Download APK <span className="font-normal">{apk.version} ↓</span>
                  </a>
                </Magnetic>
                <ol className="mt-5 space-y-2 text-sm text-muted">
                  <li>
                    <span className="text-lime">01</span> Download the APK on your Android phone.
                  </li>
                  <li>
                    <span className="text-lime">02</span> Open it and allow installs from this source.
                  </li>
                  <li>
                    <span className="text-lime">03</span> Tap Install. Updates ship as new releases.
                  </li>
                </ol>
              </>
            )}
            {zip && (
              <>
                <Magnetic className="block" strength={0.15}>
                  <a
                    href={zip.url}
                    data-cursor="Get"
                    className="flex min-h-14 items-center justify-between rounded-xl bg-lime px-5 font-bold text-ink"
                  >
                    Download zip <span className="font-normal">{zip.version} ↓</span>
                  </a>
                </Magnetic>
                <ol className="mt-5 space-y-2 text-sm text-muted">
                  <li>
                    <span className="text-lime">01</span> Download the zip and unzip it.
                  </li>
                  <li>
                    <span className="text-lime">02</span> Open chrome://extensions and turn on Developer mode.
                  </li>
                  <li>
                    <span className="text-lime">03</span> Click Load unpacked, pick the folder, then open a new tab.
                  </li>
                </ol>
              </>
            )}
            {install && (
              <div className="space-y-2">
                {install.map((cmd) => (
                  <CopyButton key={cmd} text={cmd} className="w-full" />
                ))}
              </div>
            )}
            {site && !apk && !desktop && !zip && (
              <Magnetic className="block" strength={0.15}>
                <a
                  href={site}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="Visit"
                  className="flex min-h-14 items-center justify-between rounded-xl bg-lime px-5 font-bold text-ink"
                >
                  Open {new URL(site).host} <span>↗</span>
                </a>
              </Magnetic>
            )}
            {extra.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
                {extra.map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-line px-3 py-2.5 text-xs transition-colors hover:border-lime"
                  >
                    {label} ↗
                  </a>
                ))}
              </div>
            )}
          </div>
        </Reveal>
      </section>

      {p.shots.length > 0 && (
        <section className="pb-24">
          <ShotStrip shots={p.shots} kind={p.shotKind} name={p.name} />
          {p.phoneShots && (
            <div className="mt-10">
              <ShotStrip shots={p.phoneShots} kind="phone" name={`${p.name} on Android`} />
            </div>
          )}
        </section>
      )}

      <section className="mx-auto max-w-[1280px] px-5 pb-28 sm:px-8">
        <Reveal>
          <p className="max-w-4xl font-display text-[clamp(26px,3.4vw,46px)] leading-[1.15] font-medium tracking-tight">
            {p.description}
          </p>
        </Reveal>
      </section>

      <NextProject project={next} />
      <SiteFooter />
    </main>
  );
}
