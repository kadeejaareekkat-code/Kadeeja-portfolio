import type { MetadataRoute } from "next";
import { PROJECTS } from "@/content/projects";
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://kadeeja-ka.vercel.app";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE, lastModified: new Date() }, ...PROJECTS.map((p) => ({ url: `${SITE}/projects/${p.slug}`, lastModified: new Date() }))];
}
