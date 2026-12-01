import type { GalleryItem } from "@/components/gallery/types";

export const galleryCategories = [
  { value: "school_visit", label: "School visits" },
  { value: "workshop", label: "Workshops" },
  { value: "masterclass", label: "Masterclasses" },
  { value: "mentorship", label: "Mentorship" },
  { value: "institutional", label: "Institutional" },
  { value: "pilot", label: "Pilot" },
] as const;

const photo = (
  name: string,
  width: number,
  height: number,
  alt: string,
): GalleryItem => ({
  id: name,
  src: `/images/activities/${name}.webp`,
  width,
  height,
  alt,
});

// Client photos shown until Supabase is connected. Titles, places and dates stay empty until the client
// confirms them (HANDOVER Q5). Photos with identifiable or possibly under-age students are excluded (Q6).
export const photos = {
  auditorium: photo(
    "college-auditorium-session",
    921,
    691,
    "A speaker with a microphone addressing a full auditorium of students",
  ),
  boardroom: photo(
    "boardroom-session",
    1090,
    817,
    "A speaker standing before students seated around a conference table",
  ),
  interaction: photo(
    "auditorium-interaction",
    1113,
    626,
    "A speaker standing among students in an auditorium, one hand raised",
  ),
  audience: photo(
    "auditorium-audience",
    1424,
    801,
    "Students in an auditorium turning towards a speaker in the aisle",
  ),
  classroom: photo(
    "classroom-lecture",
    1262,
    564,
    "A speaker at the board of a full classroom, seen from behind the students",
  ),
  programming: photo(
    "programming-session",
    780,
    1040,
    "An instructor beside a screen of code while students work on laptops",
  ),
  lecture: photo(
    "lecture-hall-talk",
    1063,
    535,
    "A speaker walking between the benches of a crowded lecture hall",
  ),
};

export const localGallery: GalleryItem[] = [
  { ...photos.audience, featured: true },
  photos.interaction,
  photos.boardroom,
  photos.programming,
  photos.lecture,
  photos.auditorium,
  photos.classroom,
];
