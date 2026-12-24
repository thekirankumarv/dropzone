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
  const mac = asset(rel, ".dmg") ?? asset(rel, ".zip");
  const windows = asset(rel, "-setup.exe");
  const complete = mac && (windows || !desktop.windows);
  return complete ? { ...desktop, version: rel.tag_name, mac, windows } : desktop;
}

async function latestVersion(v: NonNullable<Project["links"]["version"]>) {
  const rel = await latestRelease(v.repo);
  if (rel) return { ...v, version: rel.tag_name };
  try {
    const res = await fetch(`https://raw.githubusercontent.com/${v.repo}/HEAD/package.json`);
    const pkg = res.ok ? await res.json() : null;
    return pkg?.version ? { ...v, version: `v${pkg.version}` } : v;
  } catch {
    return v;
  }
}

async function refresh(p: Project): Promise<Project> {
  const { apk, desktop, zip, version } = p.links;
  if (apk && desktop) {
    const [latestApk, latestApp] = await Promise.all([latestFile(apk, ".apk"), latestDesktop(desktop)]);
    return { ...p, links: { ...p.links, apk: latestApk, desktop: latestApp } };
  }
  if (apk) return { ...p, links: { ...p.links, apk: await latestFile(apk, ".apk") } };
  if (zip) return { ...p, links: { ...p.links, zip: await latestFile(zip, ".zip") } };
  if (desktop) return { ...p, links: { ...p.links, desktop: await latestDesktop(desktop) } };
  if (version) return { ...p, links: { ...p.links, version: await latestVersion(version) } };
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
