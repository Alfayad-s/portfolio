import { experiments } from "@/data/experiments";
import { getAllIdentityPages } from "@/data/identity";
import { getAllProjects } from "@/data/projectsData";
import { absoluteUrl, getProjectPageUrl } from "@/lib/project-seo";

const lastModified = new Date("2026-12-12");

export default function sitemap() {
  return [
    { url: absoluteUrl(), lastModified, changeFrequency: "weekly", priority: 1 },
    ...getAllIdentityPages().map(({ path }) => ({
      url: absoluteUrl(path),
      lastModified,
      changeFrequency: "weekly",
      priority: path === "/about" ? 0.95 : 0.9,
    })),
    { url: absoluteUrl("/experiments"), lastModified, changeFrequency: "weekly", priority: 0.7 },
    ...experiments.map(({ slug }) => ({
      url: absoluteUrl(`/experiments/${slug}`),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    })),
    ...getAllProjects().map(({ slug }) => ({
      url: getProjectPageUrl(slug),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
  ];
}
