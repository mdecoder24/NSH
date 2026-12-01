export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  title?: string;
  location?: string;
  date?: string;
  description?: string;
  category?: string;
  featured?: boolean;
};
