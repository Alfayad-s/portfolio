import { getAllProjects } from "@/data/projectsData";
import { absoluteUrl, getProjectPageUrl } from "@/lib/project-seo";

export default function sitemap() {
  return [
    { url: absoluteUrl() },
    ...getAllProjects().map(({ slug }) => ({ url: getProjectPageUrl(slug) })),
  ];
}
