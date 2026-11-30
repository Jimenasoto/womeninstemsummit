import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://womeninstemsummit.vercel.app";

const ROUTES = [
  "",
  "/about",
  "/schedule",
  "/speakers",
  "/last-year",
  "/sponsors",
  "/faq",
  "/register",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
  }));
}
