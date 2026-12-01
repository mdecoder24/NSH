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
import { Section } from "@/components/layout/Section";
import { AudienceGrid } from "@/components/sections/AudienceGrid";
import { CTABand } from "@/components/sections/CTABand";
import { Hero } from "@/components/sections/Hero";
import { IconCardGrid } from "@/components/sections/IconCardGrid";
import { MemberCards } from "@/components/sections/MemberCards";
import { ProfessionNetwork } from "@/components/sections/ProfessionNetwork";
import { SplitSection } from "@/components/sections/SplitSection";
import { StackedSection } from "@/components/sections/StackedSection";
import { StatementSection } from "@/components/sections/StatementSection";
import { StepFlow } from "@/components/sections/StepFlow";
import { TierList } from "@/components/sections/TierList";
import { Reveal } from "@/components/ui/Reveal";
import { Scene3D } from "@/components/three/Scene3D";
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
        media={<Scene3D name="circle" priority />}
      />
      <StatementSection content={skillupCircle.why} line="circle" />
      <StackedSection content={skillupCircle.members} line="circle">
        <MemberCards cards={skillupCircle.members.cards} />
      </StackedSection>
      <Section id={idea.id} ruled>
        <Reveal className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-h2">{idea.title}</h2>
            <p className="mt-4 text-lead font-medium text-ink">
              {idea.intro[0]}
            </p>
            <p className="mt-12">{idea.intro[1]}</p>
            <blockquote className="mt-4 max-w-4xl border-l-8 border-growth pl-6 font-display text-h3 font-semibold text-ink md:pl-8">
              {idea.intro[2]}
            </blockquote>
          </div>
          <ProfessionNetwork />
        </Reveal>
      </Section>
      <StackedSection content={skillupCircle.benefits} line="circle">
        <IconCardGrid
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
      </StackedSection>
      <StackedSection content={skillupCircle.activities} line="mentorship" />
      <StackedSection content={skillupCircle.steps} line="circle">
        <StepFlow steps={skillupCircle.steps.cards} line="circle" />
      </StackedSection>
      <StackedSection content={skillupCircle.membership} line="circle">
        <TierList
          cards={skillupCircle.membership.cards}
          icons={[GraduationCap, Briefcase, Handshake, Rocket, Building2]}
        />
      </StackedSection>
      <StackedSection content={skillupCircle.values} line="school">
        <AudienceGrid cards={skillupCircle.values.cards} icons={[]} />
      </StackedSection>
      <SplitSection
        content={skillupCircle.vision}
        line="circle"
        media={
          <Photo
            className="drift"
            item={photos.auditorium}
            sizes="(min-width: 1024px) 45vw, 100vw"
            ratio="aspect-[4/3]"
          />
        }
      />
      <CTABand content={skillupCircle.join} line="circle" />
    </>
  );
}
