import { notFound } from "next/navigation";
import { SceneStill } from "@/components/three/SceneStill";
import type { SceneName } from "@/lib/scene3d/scenes";

export const metadata = { robots: { index: false } };

const names: SceneName[] = [
  "ecosystem",
  "school",
  "mentorship",
  "circle",
  "economy",
  "bharat",
];

export default function DevScenesPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <div className="flex flex-wrap">
      <h1 className="sr-only">Scene stills</h1>
      {names.map((name) => (
        <SceneStill key={name} name={name} />
      ))}
    </div>
  );
}
