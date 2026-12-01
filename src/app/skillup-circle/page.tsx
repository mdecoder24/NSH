import { photos } from "@/config/gallery";
import { Photo } from "@/components/gallery/Photo";
import {
  Award,
  Briefcase,
  Building2,
  CalendarDays,
  Compass,
  FolderKanban,
  GraduationCap,
  Handshake,
  Lightbulb,
  Network,
  Rocket,
} from "lucide-react";
import { skillupCircle } from "@/content/skillup-circle";
import { InfoGrid } from "@/components/sections/InfoGrid";
import { chapters } from "@/config/chapters";
import { Chapters } from "@/components/layout/Chapters";
import { SectionBox } from "@/components/sections/SectionBox";
import { CTABand } from "@/components/sections/CTABand";
import { Hero } from "@/components/sections/Hero";
import { ProfessionNetwork } from "@/components/sections/ProfessionNetwork";
import { StepFlow } from "@/components/sections/StepFlow";
import { TierList } from "@/components/sections/TierList";
import { memberIcons } from "@/components/sections/memberIcons";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "SkillUp Circle",
  description: skillupCircle.hero.intro[0] ?? "",
  path: "/skillup-circle",
});

const { idea } = skillupCircle;

export default function SkillUpCirclePage() {
  return (
    <>
      <Hero
        content={skillupCircle.hero}
        line="circle"
        media={
          <Photo
            item={photos.audience}
            sizes="(min-width: 1024px) 45vw, 100vw"
            priority
          />
        }
      />
      <Chapters names={chapters.circle} line="circle">
        <div className="grid gap-5 md:gap-6">
          <SectionBox content={skillupCircle.why} line="circle" />
          <SectionBox content={skillupCircle.members} line="circle">
            <InfoGrid
              icons={memberIcons}
              cards={skillupCircle.members.cards}
              line="circle"
            />
          </SectionBox>
          <SectionBox
            content={{ ...idea, intro: idea.intro.slice(0, 2) }}
            line="circle"
          >
            <blockquote className="rounded-card bg-growth/10 p-6 font-display text-h3 font-semibold text-ink md:p-8">
              {idea.intro[2]}
            </blockquote>
            <ProfessionNetwork />
          </SectionBox>
        </div>
        <div className="grid gap-5 md:gap-6">
          <SectionBox content={skillupCircle.benefits} line="circle">
            <InfoGrid
              cards={skillupCircle.benefits.cards}
              icons={[
                Network,
                Lightbulb,
                Compass,
                FolderKanban,
                Briefcase,
                Rocket,
                CalendarDays,
                Award,
              ]}
              line="circle"
            />
          </SectionBox>
          <SectionBox content={skillupCircle.activities} line="circle" />
        </div>
        <div className="grid gap-5 md:gap-6">
          <SectionBox content={skillupCircle.steps} line="circle">
            <StepFlow steps={skillupCircle.steps.cards} line="circle" />
          </SectionBox>
          <SectionBox content={skillupCircle.membership} line="circle">
            <TierList
              cards={skillupCircle.membership.cards}
              icons={[GraduationCap, Briefcase, Handshake, Rocket, Building2]}
            />
          </SectionBox>
        </div>
        <div className="grid gap-5 md:gap-6">
          <SectionBox content={skillupCircle.values} line="circle">
            <InfoGrid
              cards={skillupCircle.values.cards}
              icons={[]}
              line="circle"
            />
          </SectionBox>
          <SectionBox
            content={skillupCircle.vision}
            line="circle"
            media={
              <Photo
                item={photos.auditorium}
                sizes="(min-width: 1024px) 380px, 100vw"
                ratio="aspect-[4/3]"
              />
            }
          />
        </div>
      </Chapters>
      <CTABand content={skillupCircle.join} line="circle" />
    </>
  );
}
