import {
  Bot,
  BrainCircuit,
  ClipboardList,
  Cpu,
  Hammer,
  LibraryBig,
  Monitor,
  UserCheck,
  Users,
  BookOpenCheck,
} from "lucide-react";
import { school } from "@/content/school";
import { Photo } from "@/components/gallery/Photo";
import { AudienceGrid } from "@/components/sections/AudienceGrid";
import { CTABand } from "@/components/sections/CTABand";
import { Hero } from "@/components/sections/Hero";
import { OfferRows } from "@/components/sections/OfferRows";
import { SkillAreaTabs } from "@/components/sections/SkillAreaTabs";
import { SplitSection } from "@/components/sections/SplitSection";
import { StackedSection } from "@/components/sections/StackedSection";
import { StepFlow } from "@/components/sections/StepFlow";
import { photos } from "@/config/gallery";
import { Scene3D } from "@/components/three/Scene3D";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "School Skill Development",
  description: school.hero.intro[1] ?? "",
  path: "/school-skill-development",
});

export default function SchoolPage() {
  return (
    <>
      <Hero
        content={school.hero}
        line="school"
        media={<Scene3D name="school" priority />}
      />
      <SplitSection
        content={school.gap}
        line="school"
        media={
          <Photo
            className="drift"
            item={photos.programming}
            sizes="(min-width: 1024px) 45vw, 100vw"
            ratio="aspect-[4/3]"
          />
        }
      />
      <StackedSection content={school.elements} line="school">
        <OfferRows
          cards={school.elements.cards}
          icons={[LibraryBig, BookOpenCheck, UserCheck, Hammer, Users]}
          line="school"
        />
      </StackedSection>
      <StackedSection content={school.areas} line="school">
        <SkillAreaTabs areas={school.areas.cards} />
      </StackedSection>
      <SplitSection
        content={school.teachers}
        line="mentorship"

        media={
          <Photo
            className="drift"
            item={photos.classroom}
            sizes="(min-width: 1024px) 45vw, 100vw"
            ratio="aspect-[9/4]"
          />
        }
      />
      <StackedSection content={school.steps} line="school">
        <StepFlow steps={school.steps.cards} line="school" />
      </StackedSection>
      <StackedSection content={school.infrastructure} line="economy">
        <AudienceGrid
          cards={school.infrastructure.cards}
          icons={[Monitor, BrainCircuit, Bot, Cpu, ClipboardList]}
        />
      </StackedSection>
      <SplitSection
        content={school.exposure}
        line="circle"
        media={
          <Photo
            className="drift"
            item={photos.interaction}
            sizes="(min-width: 1024px) 45vw, 100vw"
            ratio="aspect-video"
          />
        }
      />
      <StackedSection content={school.partners} line="circle" />
      <StackedSection content={school.outcomes} line="school" />
      <CTABand content={school.cta} line="school" />
    </>
  );
}
