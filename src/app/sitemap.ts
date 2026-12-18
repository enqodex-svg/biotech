export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { anatomySystems, lessons, research, scientists, simulations, terms } from "@/content";

const baseUrl = "https://enqodex-svg.github.io/biotech";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "learn/", "encyclopedia/", "scientists/", "research/", "simulations/", "anatomy/", "knowledge-map/", "search/", "medical-disclaimer/", "history/", "trials/", "institutions/", "paths/", "tutor/", "platform/", "admin/"];
  const lessonRoutes = lessons.map((lesson) => `/learn/${lesson.slug}/`);
  const termRoutes = terms.map((term) => `/encyclopedia/${term.slug}/`);
  const scientistRoutes = scientists.map((scientist) => `/scientists/${scientist.slug}/`);
  const researchRoutes = research.map((item) => `/research/${item.slug}/`);
  const simulationRoutes = simulations.map((simulation) => `/simulations/${simulation.slug}/`);
  const anatomyRoutes = anatomySystems.map((system) => `/anatomy/${system.slug}/`);

  return [...staticRoutes, ...lessonRoutes, ...termRoutes, ...scientistRoutes, ...researchRoutes, ...simulationRoutes, ...anatomyRoutes].map(
    (route) => ({
      url: `${baseUrl}/${route}`.replace(/\/$/, "") + "/",
      lastModified: new Date(),
    })
  );
}