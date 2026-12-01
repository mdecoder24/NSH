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
import { audienceIcons } from "@/components/sections/audienceIcons";
import { RailPage } from "@/components/layout/RailPage";
import { InfoGrid } from "@/components/sections/InfoGrid";
import { CTABand } from "@/components/sections/CTABand";
import { EcosystemGraphic } from "@/components/sections/EcosystemGraphic";
import { Hero } from "@/components/sections/Hero";
import { SplitSection } from "@/components/sections/SplitSection";
import { StackedSection } from "@/components/sections/StackedSection";
import { StatementSection } from "@/components/sections/StatementSection";
import { StepFlow } from "@/components/sections/StepFlow";
import { photos } from "@/config/gallery";
import { mentorship } from "@/content/mentorship";
import { school } from "@/content/school";
import { skillEconomy } from "@/content/skill-economy";
import { skillupCircle } from "@/content/skillup-circle";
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
            className="drift"
            item={photos.classroom}
            priority
            ratio="aspect-[4/3]"
            sizes="(min-width: 1280px) 1232px, 100vw"
          />
        }
      />
      <Section ruled>
        <EcosystemGraphic
          summaries={{
            school: school.hero.label,
            mentorship: mentorship.hero.label,
            circle: skillupCircle.hero.label,
            economy: skillEconomy.hero.title,
          }}
        />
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
              className="drift"
              item={photos.interaction}
              sizes="(min-width: 1024px) 45vw, 100vw"
              ratio="aspect-[3/2] md:aspect-[2/1]"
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
              className="drift"
              item={photos.lecture}
              sizes="(min-width: 1024px) 45vw, 100vw"
              ratio="aspect-[3/2] md:aspect-[2/1]"
            />
          }
        />
        <StackedSection content={about.approach} line="school">
          <StepFlow steps={about.approach.cards} line="school" />
        </StackedSection>
        <StackedSection content={about.serve} line="school">
          <InfoGrid
            cards={about.serve.cards}
            icons={audienceIcons}
            line="school"
          />
        </StackedSection>
        <SplitSection
          content={about.longTerm}
          line="school"
          media={
            <Photo
              className="drift"
              item={photos.auditorium}
              sizes="(min-width: 1024px) 45vw, 100vw"
              ratio="aspect-[3/2] md:aspect-[2/1]"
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
