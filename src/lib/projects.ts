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

async function latestFile(file: NonNullable<Project["links"]["apk"]>, suffix: string) {
  const rel = await latestRelease(file.repo);
  const url = rel && asset(rel, suffix);
  return url ? { ...file, version: rel.tag_name, url } : file;
}

async function latestDesktop(desktop: NonNullable<Project["links"]["desktop"]>) {
  const rel = await latestRelease(desktop.repo);
  if (!rel) return desktop;
  const mac = asset(rel, ".dmg");
  const windows = asset(rel, "-setup.exe");
  return mac && windows ? { ...desktop, version: rel.tag_name, mac, windows } : desktop;
}

async function refresh(p: Project): Promise<Project> {
  const { apk, desktop, zip } = p.links;
  if (apk) return { ...p, links: { ...p.links, apk: await latestFile(apk, ".apk") } };
  if (zip) return { ...p, links: { ...p.links, zip: await latestFile(zip, ".zip") } };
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
