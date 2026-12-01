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
import { Photo } from "@/components/gallery/Photo";
import { Section } from "@/components/layout/Section";
import { RailPage } from "@/components/layout/RailPage";
import { InfoGrid } from "@/components/sections/InfoGrid";
import { CTABand } from "@/components/sections/CTABand";
import { RisingPillars } from "@/components/sections/RisingPillars";
import { RowList } from "@/components/sections/RowList";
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
          <Photo
            item={photos.classroom}
            priority
            ratio="aspect-[4/3]"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
        }
      />
      <Section ruled>
        <RisingPillars />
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
            <Photo
              item={photos.interaction}
              sizes="(min-width: 1024px) 620px, 100vw"
              ratio="aspect-[4/3] lg:aspect-square"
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
          content={about.philosophy}
          line="school"
          media={
            <Photo
              item={photos.lecture}
              sizes="(min-width: 1024px) 620px, 100vw"
              ratio="aspect-[4/3] lg:aspect-square"
            />
          }
        />
        <StackedSection content={about.approach} line="school">
          <StepFlow steps={about.approach.cards} line="school" />
        </StackedSection>
        <StackedSection content={about.serve} line="school">
          <RowList cards={about.serve.cards} />
        </StackedSection>
        <SplitSection
          content={about.longTerm}
          line="school"
          media={
            <Photo
              item={photos.auditorium}
              sizes="(min-width: 1024px) 620px, 100vw"
              ratio="aspect-[4/3] lg:aspect-square"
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
