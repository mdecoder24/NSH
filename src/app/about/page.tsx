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
import { AudienceGrid } from "@/components/sections/AudienceGrid";
import { audienceIcons } from "@/components/sections/audienceIcons";
import { CTABand } from "@/components/sections/CTABand";
import { EcosystemGraphic } from "@/components/sections/EcosystemGraphic";
import { Hero } from "@/components/sections/Hero";
import { IconCardGrid } from "@/components/sections/IconCardGrid";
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
        layout="below"
        media={
          <Photo
            className="drift"
            item={photos.classroom}
            priority
            ratio="aspect-[4/3] md:aspect-[9/4]"
            sizes="(min-width: 1280px) 1232px, 100vw"
          />
        }
      />
      <Section>
        <EcosystemGraphic
          summaries={{
            school: school.hero.label,
            mentorship: mentorship.hero.label,
            circle: skillupCircle.hero.label,
            economy: skillEconomy.hero.title,
          }}
        />
      </Section>
      <StatementSection content={about.vision} line="school" />
      <SplitSection
        content={about.mission}
        line="school"
        media={
          <Photo
            className="drift"
            item={photos.interaction}
            sizes="(min-width: 1024px) 45vw, 100vw"
            ratio="aspect-video"
          />
        }
      />
      <StackedSection content={about.objectives} line="mentorship">
        <IconCardGrid
          cards={about.objectives.cards}
          icons={icons}
          line="mentorship"
        />
      </StackedSection>
      <SplitSection
        content={about.philosophy}
        line="mentorship"
        media={
          <Photo
            className="drift"
            item={photos.lecture}
            sizes="(min-width: 1024px) 45vw, 100vw"
            ratio="aspect-[2/1]"
          />
        }
      />
      <StackedSection content={about.approach} line="circle">
        <StepFlow steps={about.approach.cards} line="circle" />
      </StackedSection>
      <StackedSection content={about.serve} line="circle">
        <AudienceGrid cards={about.serve.cards} icons={audienceIcons} />
      </StackedSection>
      <SplitSection
        content={about.longTerm}
        line="economy"
        media={
          <Photo
            className="drift"
            item={photos.auditorium}
            sizes="(min-width: 1024px) 45vw, 100vw"
            ratio="aspect-[4/3]"
          />
        }
      />
      <CTABand
        content={about.belief}
        line="school"
        buttons={["Partner With Us", "Contact Our Team"]}
      />
    </>
  );
}
