import { photos } from "@/config/gallery";
import type { RouteLine } from "@/config/site";

export const pillarPhotos: Record<RouteLine, (typeof photos)["audience"]> = {
  school: photos.classroom,
  mentorship: photos.interaction,
  circle: photos.boardroom,
  economy: photos.programming,
};
