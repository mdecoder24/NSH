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
import { InfoGrid } from "@/components/sections/InfoGrid";
import { chapters } from "@/config/chapters";
import { Chapters } from "@/components/layout/Chapters";
import { SectionBox } from "@/components/sections/SectionBox";
import { CTABand } from "@/components/sections/CTABand";
import { Hero } from "@/components/sections/Hero";
import { SkillAreaTabs } from "@/components/sections/SkillAreaTabs";
import { StepFlow } from "@/components/sections/StepFlow";
import { photos } from "@/config/gallery";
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
        media={
          <Photo
            item={photos.boardroom}
            sizes="(min-width: 1024px) 45vw, 100vw"
            priority
          />
        }
      />
      <Chapters names={chapters.school} line="school">
        <div className="grid gap-5 md:gap-6">
          <SectionBox
            content={school.gap}
            line="school"
            media={
              <Photo
                item={photos.programming}
                sizes="(min-width: 1024px) 380px, 100vw"
                ratio="aspect-[4/3]"
              />
            }
          />
          <SectionBox content={school.elements} line="school">
            <InfoGrid
              cards={school.elements.cards}
              icons={[LibraryBig, BookOpenCheck, UserCheck, Hammer, Users]}
              line="school"
            />
          </SectionBox>
        </div>
        <div className="grid gap-5 md:gap-6">
          <SectionBox content={school.areas} line="school">
            <SkillAreaTabs areas={school.areas.cards} />
          </SectionBox>
          <SectionBox
            content={school.teachers}
            line="school"

            media={
              <Photo
                item={photos.classroom}
                sizes="(min-width: 1024px) 380px, 100vw"
                ratio="aspect-[4/3]"
              />
            }
          />
        </div>
        <div className="grid gap-5 md:gap-6">
          <SectionBox content={school.steps} line="school">
            <StepFlow steps={school.steps.cards} line="school" />
          </SectionBox>
          <SectionBox content={school.infrastructure} line="school">
            <InfoGrid
              cards={school.infrastructure.cards}
              icons={[Monitor, BrainCircuit, Bot, Cpu, ClipboardList]}
              line="school"
            />
          </SectionBox>
          <SectionBox
            content={school.exposure}
            line="school"
            media={
              <Photo
                item={photos.interaction}
                sizes="(min-width: 1024px) 380px, 100vw"
                ratio="aspect-[4/3]"
              />
            }
          />
        </div>
        <div className="grid gap-5 md:gap-6">
          <SectionBox content={school.partners} line="school" />
          <SectionBox content={school.outcomes} line="school" />
        </div>
      </Chapters>
      <CTABand content={school.cta} line="school" />
    </>
  );
}
