import { cacheLife } from "next/cache";
import { PROJECTS, type Project } from "@/projects";

type Release = { tag_name: string; assets: { name: string; browser_download_url: string }[] };

async function latestRelease(repo: string): Promise<Release | null> {
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

const asset = (rel: Release, suffix: string) => rel.assets.find((a) => a.name.endsWith(suffix))?.browser_download_url;

async function latestApk(apk: NonNullable<Project["links"]["apk"]>) {
  const rel = await latestRelease(apk.repo);
  const url = rel && asset(rel, ".apk");
  return url ? { ...apk, version: rel.tag_name, url } : apk;
}

async function latestDesktop(desktop: NonNullable<Project["links"]["desktop"]>) {
  const rel = await latestRelease(desktop.repo);
  if (!rel) return desktop;
  const mac = asset(rel, ".dmg");
  const windows = asset(rel, "-setup.exe");
  return mac && windows ? { ...desktop, version: rel.tag_name, mac, windows } : desktop;
}

async function refresh(p: Project): Promise<Project> {
  const { apk, desktop } = p.links;
  if (apk) return { ...p, links: { ...p.links, apk: await latestApk(apk) } };
  if (desktop) return { ...p, links: { ...p.links, desktop: await latestDesktop(desktop) } };
  return p;
}

export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("hours");
  return Promise.all(PROJECTS.map(refresh));
}

export async function getProject(slug: string) {
  const all = await getProjects();
  const i = all.findIndex((p) => p.slug === slug);
  return i < 0 ? null : { project: all[i], next: all[(i + 1) % all.length] };
}
