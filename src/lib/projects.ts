import { cacheLife } from "next/cache";
import { PROJECTS, type Project } from "@/projects";

async function latestApk(apk: NonNullable<Project["links"]["apk"]>) {
  try {
    const res = await fetch(`https://api.github.com/repos/${apk.repo}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) return apk;
    const rel: { tag_name: string; assets: { name: string; browser_download_url: string }[] } = await res.json();
    const asset = rel.assets.find((a) => a.name.endsWith(".apk"));
    return asset ? { ...apk, version: rel.tag_name, url: asset.browser_download_url } : apk;
  } catch {
    return apk;
  }
}

export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("hours");
  return Promise.all(
    PROJECTS.map(async (p) => (p.links.apk ? { ...p, links: { ...p.links, apk: await latestApk(p.links.apk) } } : p)),
  );
}

export async function getProject(slug: string) {
  const all = await getProjects();
  const i = all.findIndex((p) => p.slug === slug);
  return i < 0 ? null : { project: all[i], next: all[(i + 1) % all.length] };
}
