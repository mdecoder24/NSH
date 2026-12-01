import { photos } from "@/config/gallery";
import { Print } from "@/components/hand/Print";
import {
  Award,
  Briefcase,
  CalendarDays,
  Compass,
  FolderKanban,
  Lightbulb,
  Network,
  Rocket,
} from "lucide-react";
import { skillupCircle } from "@/content/skillup-circle";
import { Section } from "@/components/layout/Section";
import { RailPage } from "@/components/layout/RailPage";
import { InfoGrid } from "@/components/sections/InfoGrid";
import { CTABand } from "@/components/sections/CTABand";
import { Hero } from "@/components/sections/Hero";
import { ProfessionNetwork } from "@/components/sections/ProfessionNetwork";
import { SplitSection } from "@/components/sections/SplitSection";
import { StackedSection } from "@/components/sections/StackedSection";
import { StatementSection } from "@/components/sections/StatementSection";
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
          <Print
            item={photos.audience}
            sizes="(min-width: 1024px) 45vw, 100vw"
            priority
          />
        }
      />
      <RailPage
        line="circle"
        sections={[
          skillupCircle.why,
          skillupCircle.members,
          skillupCircle.benefits,
          skillupCircle.activities,
          skillupCircle.steps,
          skillupCircle.membership,
          skillupCircle.values,
          skillupCircle.vision,
        ]}
      >
        <StatementSection content={skillupCircle.why} line="circle" />
        <StackedSection content={skillupCircle.members} line="circle">
          <InfoGrid
            icons={memberIcons}
            cards={skillupCircle.members.cards}
            line="circle"
          />
        </StackedSection>
        <Section id={idea.id}>
          <div className="rise grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-h2">{idea.title}</h2>
              <p className="mt-4 text-lead font-medium text-ink">
                {idea.intro[0]}
              </p>
              <p className="mt-12">{idea.intro[1]}</p>
              <blockquote className="mt-4 max-w-4xl font-hand text-h2 text-ink">
                {idea.intro[2]}
              </blockquote>
            </div>
            <ProfessionNetwork />
          </div>
        </Section>
        <StackedSection
          content={skillupCircle.benefits}
          paper="plain"
          line="circle"
        >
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
        </StackedSection>
        <StackedSection content={skillupCircle.activities} line="circle" />
        <StackedSection
          content={skillupCircle.steps}
          paper="plain"
          line="circle"
        >
          <StepFlow steps={skillupCircle.steps.cards} line="circle" />
        </StackedSection>
        <StackedSection content={skillupCircle.membership} line="circle">
          <TierList cards={skillupCircle.membership.cards} />
        </StackedSection>
        <StackedSection
          content={skillupCircle.values}
          paper="plain"
          line="circle"
        >
          <InfoGrid
            cards={skillupCircle.values.cards}
            icons={[]}
            line="circle"
          />
        </StackedSection>
        <SplitSection
          content={skillupCircle.vision}
          line="circle"
          media={
            <Print
              item={photos.auditorium}
              sizes="(min-width: 1024px) 560px, 90vw"
              ratio="aspect-[4/3]"
            />
          }
        />
      </RailPage>
      <CTABand content={skillupCircle.join} line="circle" />
    </>
  );
}
