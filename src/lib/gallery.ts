import "server-only";
import type { GalleryItem } from "@/components/gallery/types";
import { localGallery } from "@/config/gallery";
import { createPublicClient } from "@/lib/supabase/public";

type GalleryRow = {
  id: string;
  title: string;
  location: string | null;
  event_date: string | null;
  description: string | null;
  image_path: string;
  category: string;
  featured: boolean;
};

/** Published photos from Supabase, or the bundled client photos when Supabase is not connected. */
export async function getGallery(): Promise<GalleryItem[]> {
  const db = createPublicClient();
  if (!db) return localGallery;
  const { data, error } = await db
    .from("gallery_items")
    .select(
      "id,title,location,event_date,description,image_path,category,featured",
    )
    .eq("published", true)
    .order("sort_order")
    .returns<GalleryRow[]>();
  if (error) {
    console.error("Gallery load failed", error.message);
    return localGallery;
  }
  if (!data.length) return localGallery;
  return data.map((row) => ({
    id: row.id,
    src: db.storage.from("activities").getPublicUrl(row.image_path).data
      .publicUrl,
    alt: row.description ?? row.title,
    width: 1200,
    height: 800,
    title: row.title,
    location: row.location ?? undefined,
    date: row.event_date ?? undefined,
    description: row.description ?? undefined,
    category: row.category,
    featured: row.featured,
  }));
}
