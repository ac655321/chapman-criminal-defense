import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { PRACTICE_AREAS } from "@/data/practice-areas";
import { COUNTY_LOCATIONS } from "@/data/locations";
import { getAllGuides } from "@/lib/guides";
import { getAllOcaReports } from "@/lib/oca-reports";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE.url,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE.url}/criminal-defense`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE.url}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE.url}/guides`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/research`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE.url}/research/harris-county-district-courts`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${SITE.url}/research/harris-county-bail-bond-amounts`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${SITE.url}/research/domestic-violence-bond-harris-county`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${SITE.url}/research/harris-county-grand-jury-no-bills`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/research/deferred-adjudication-harris-county`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/research/will-my-charge-be-dismissed`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/research/assault-family-violence-dropped`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/research/harris-county-dwi-outcomes`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/research/how-long-does-a-dwi-take`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/research/harris-county-jury-trials`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/research/houston-criminal-appeals-2026`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE.url}/guides/texas-criminal-law-changes-2025`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${SITE.url}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/privacy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE.url}/terms`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const practiceRoutes: MetadataRoute.Sitemap = PRACTICE_AREAS.map((area) => ({
    url: `${SITE.url}/criminal-defense/${area.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const locationRoutes: MetadataRoute.Sitemap = COUNTY_LOCATIONS.map((loc) => ({
    url: `${SITE.url}/locations/${loc.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const guideRoutes: MetadataRoute.Sitemap = getAllGuides().map((guide) => ({
    url: `${SITE.url}/guides/${guide.slug}`,
    lastModified: new Date(guide.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const ocaReportRoutes: MetadataRoute.Sitemap = getAllOcaReports().map(
    (rep) => ({
      url: `${SITE.url}/research/${rep.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.88,
    })
  );

  return [
    ...staticRoutes,
    ...practiceRoutes,
    ...locationRoutes,
    ...ocaReportRoutes,
    ...guideRoutes,
  ];
}
