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
import { RailPage } from "@/components/layout/RailPage";
import { InfoGrid } from "@/components/sections/InfoGrid";
import { CTABand } from "@/components/sections/CTABand";
import { Hero } from "@/components/sections/Hero";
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
      <RailPage
        line="school"
        sections={[
          school.gap,
          school.elements,
          school.areas,
          school.teachers,
          school.steps,
          school.infrastructure,
          school.exposure,
          school.partners,
          school.outcomes,
        ]}
      >
        <SplitSection
          content={school.gap}
          line="school"
          media={
            <Photo
              className="drift"
              item={photos.programming}
              sizes="(min-width: 1024px) 45vw, 100vw"
              ratio="aspect-[3/2] md:aspect-[2/1]"
            />
          }
        />
        <StackedSection content={school.elements} line="school">
          <InfoGrid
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
          line="school"

          media={
            <Photo
              className="drift"
              item={photos.classroom}
              sizes="(min-width: 1024px) 45vw, 100vw"
              ratio="aspect-[3/2] md:aspect-[2/1]"
            />
          }
        />
        <StackedSection content={school.steps} line="school">
          <StepFlow steps={school.steps.cards} line="school" />
        </StackedSection>
        <StackedSection content={school.infrastructure} line="school">
          <InfoGrid
            cards={school.infrastructure.cards}
            icons={[Monitor, BrainCircuit, Bot, Cpu, ClipboardList]}
            line="school"
          />
        </StackedSection>
        <SplitSection
          content={school.exposure}
          line="school"
          media={
            <Photo
              className="drift"
              item={photos.interaction}
              sizes="(min-width: 1024px) 45vw, 100vw"
              ratio="aspect-[3/2] md:aspect-[2/1]"
            />
          }
        />
        <StackedSection content={school.partners} line="school" />
        <StackedSection content={school.outcomes} line="school" />
      </RailPage>
      <CTABand content={school.cta} line="school" />
    </>
  );
}
