import type { Metadata } from "next";
import { site } from "@/config/site";

export function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export type PageMetaProps = {
  title: string;
  description: string;
  path: string;
};

export function pageMetadata({
  title,
  description,
  path,
}: PageMetaProps): Metadata {
  const fullTitle =
    path === "/" ? `${site.name} – ${title}` : `${title} | ${site.name}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: "/images/og/default.jpg",
          width: 1200,
          height: 630,
          alt: site.name,
        },
      ],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
