import type { MetadataRoute } from "next";
import { PROJECTS_INDEX_PATH, projectPath, projects } from "@/data/projects";
import { SERVICES_INDEX_PATH, servicePath, services } from "@/data/services";
import { site } from "@/data/site";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

const lastModified = new Date(`${site.updated}T00:00:00.000Z`);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: absoluteUrl(SERVICES_INDEX_PATH),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...services.map((service) => ({
      url: absoluteUrl(servicePath(service.id)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    {
      url: absoluteUrl(PROJECTS_INDEX_PATH),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...projects.map((project) => ({
      url: absoluteUrl(projectPath(project.id)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
