import {
  BookOpen,
  Briefcase,
  Compass,
  Globe,
  Handshake,
  Laptop,
  Lightbulb,
  MessagesSquare,
} from "lucide-react";
import { about } from "@/content/about";
import { Print } from "@/components/hand/Print";
import { Section } from "@/components/layout/Section";
import { RailPage } from "@/components/layout/RailPage";
import { InfoGrid } from "@/components/sections/InfoGrid";
import { CTABand } from "@/components/sections/CTABand";
import { PillarPrints } from "@/components/sections/PillarPrints";
import { Register } from "@/components/sections/Register";
import { Hero } from "@/components/sections/Hero";
import { SplitSection } from "@/components/sections/SplitSection";
import { StackedSection } from "@/components/sections/StackedSection";
import { StatementSection } from "@/components/sections/StatementSection";
import { StepFlow } from "@/components/sections/StepFlow";
import { photos } from "@/config/gallery";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description: about.intro.intro[0] ?? "",
  path: "/about",
});

const icons = [
  Laptop,
  Globe,
  BookOpen,
  MessagesSquare,
  Handshake,
  Lightbulb,
  Compass,
  Briefcase,
];

export default function AboutPage() {
  return (
    <>
      <Hero
        content={about.intro}
        line="school"
        media={
          <Print
            item={photos.classroom}
            priority
            ratio="aspect-[4/3]"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
        }
      />
      <Section>
        <PillarPrints />
      </Section>
      <RailPage
        line="school"
        sections={[
          about.vision,
          about.mission,
          about.objectives,
          about.philosophy,
          about.approach,
          about.serve,
          about.longTerm,
        ]}
      >
        <StatementSection content={about.vision} line="school" />
        <SplitSection
          content={about.mission}
          line="school"
          media={
            <Print
              item={photos.interaction}
              sizes="(min-width: 1024px) 560px, 90vw"
              ratio="aspect-[4/3]"
            />
          }
        />
        <StackedSection content={about.objectives} line="school">
          <InfoGrid
            cards={about.objectives.cards}
            icons={icons}
            line="school"
          />
        </StackedSection>
        <SplitSection
          flip
          content={about.philosophy}
          line="school"
          media={
            <Print
              tilt={1.6}
              tape="corners"
              item={photos.lecture}
              sizes="(min-width: 1024px) 560px, 90vw"
              ratio="aspect-[4/3]"
            />
          }
        />
        <StackedSection content={about.approach} paper="plain" line="school">
          <StepFlow steps={about.approach.cards} line="school" />
        </StackedSection>
        <StackedSection content={about.serve} line="school">
          <Register cards={about.serve.cards} />
        </StackedSection>
        <SplitSection
          content={about.longTerm}
          line="school"
          media={
            <Print
              item={photos.auditorium}
              sizes="(min-width: 1024px) 560px, 90vw"
              ratio="aspect-[4/3]"
            />
          }
        />
      </RailPage>
      <CTABand
        content={about.belief}
        line="school"
        buttons={["Partner With Us", "Contact Our Team"]}
      />
    </>
  );
}
