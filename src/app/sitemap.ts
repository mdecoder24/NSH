import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

const paths = [
  "",
  "/about",
  "/school-skill-development",
  "/mentorship",
  "/skillup-circle",
  "/skill-economy",
  "/activities",
  "/contact",
  "/become-a-mentor",
  "/join",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${siteUrl()}${path}` }));
}
