import { photos } from "@/config/gallery";
import { Print } from "@/components/hand/Print";
import {
  Code2,
  Landmark,
  Palette,
  PenTool,
  Presentation,
  Rocket,
  Scale,
  GraduationCap,
  FolderKanban,
  Handshake,
  Laptop,
  MessagesSquare,
  Building2,
} from "lucide-react";
import { skillEconomy } from "@/content/skill-economy";
import { contact } from "@/content/contact";
import { Container } from "@/components/layout/Container";
import { RailPage } from "@/components/layout/RailPage";
import { InfoGrid } from "@/components/sections/InfoGrid";
import { CTABand } from "@/components/sections/CTABand";
import { Hero } from "@/components/sections/Hero";
import { JourneyArrow } from "@/components/sections/JourneyArrow";
import { SplitSection } from "@/components/sections/SplitSection";
import { StackedSection } from "@/components/sections/StackedSection";
import { StatementSection } from "@/components/sections/StatementSection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Skill Economy",
  description: skillEconomy.hero.intro[2] ?? "",
  path: "/skill-economy",
});

export default function SkillEconomyPage() {
  return (
    <>
      <Hero
        content={skillEconomy.hero}
        line="economy"
        media={
          <Print
            item={photos.interaction}
            sizes="(min-width: 1024px) 45vw, 100vw"
            priority
          />
        }
      />
      <Container className="pb-16 md:pb-20">
        <JourneyArrow />
      </Container>
      <RailPage
        line="economy"
        sections={[
          skillEconomy.how,
          skillEconomy.opportunities,
          skillEconomy.earn,
          skillEconomy.business,
          skillEconomy.rural,
        ]}
      >
        <SplitSection
          content={skillEconomy.how}
          line="economy"
          media={
            <Print
              item={photos.programming}
              sizes="(min-width: 1024px) 560px, 90vw"
              ratio="aspect-[4/3]"
            />
          }
        />
        <StackedSection content={skillEconomy.opportunities} line="economy">
          <InfoGrid
            cards={skillEconomy.opportunities.cards}
            icons={[
              GraduationCap,
              Code2,
              Presentation,
              Landmark,
              Scale,
              Palette,
              Rocket,
              PenTool,
            ]}
            line="economy"
          />
        </StackedSection>
        <StackedSection
          content={skillEconomy.earn}
          paper="plain"
          line="economy"
        >
          <InfoGrid
            cards={skillEconomy.earn.cards}
            icons={[
              Laptop,
              FolderKanban,
              Presentation,
              MessagesSquare,
              Palette,
              Handshake,
              Building2,
            ]}
            line="economy"
          />
        </StackedSection>
        <SplitSection
          flip
          content={skillEconomy.business}
          line="economy"
          media={
            <Print
              tilt={1.6}
              tape="corners"
              item={photos.boardroom}
              sizes="(min-width: 1024px) 560px, 90vw"
              ratio="aspect-[4/3]"
            />
          }
        />
        <StatementSection content={skillEconomy.rural} line="economy" />
      </RailPage>
      <CTABand
        content={contact.closing}
        line="economy"
        buttons={["Join SkillUp Circle", "Contact Our Team"]}
      />
    </>
  );
}
