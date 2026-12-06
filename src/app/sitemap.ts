import type { MetadataRoute } from "next";
import { workExperience } from "./_components/lib/data";
import { SITE_URL } from "./_components/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const companyRoutes: MetadataRoute.Sitemap = workExperience.map(
    (company) => ({
      url: `${SITE_URL}/company/${company.track}`,
      changeFrequency: "yearly",
      priority: 0.6,
    }),
  );

  return [
    {
      url: SITE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...companyRoutes,
  ];
}
