import type { MetadataRoute } from "next";
import { SHOWCASE_PROJECTS, projectHref } from "@/constants/allProjects";
import { SITE_URL } from "@/constants/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/projects", ...SHOWCASE_PROJECTS.map(projectHref)].map((path) => ({ url: SITE_URL + path }));
}
