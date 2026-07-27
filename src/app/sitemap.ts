import type { MetadataRoute } from "next";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://lewispecialitydental.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/services",
    "/about",
    "/locations",
    "/contact",
    "/book",
    "/gallery",
    "/blog",
    "/blog/caring-for-braces-at-home",
    "/blog/zirconia-crowns-explained",
    "/blog/why-regular-dental-checkups-matter",
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
