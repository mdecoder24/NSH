import { photos } from "@/config/gallery";
import { Photo } from "@/components/gallery/Photo";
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
import { AudienceGrid } from "@/components/sections/AudienceGrid";
import { CTABand } from "@/components/sections/CTABand";
import { Hero } from "@/components/sections/Hero";
import { IconCardGrid } from "@/components/sections/IconCardGrid";
import { JourneyArrow } from "@/components/sections/JourneyArrow";
import { SplitSection } from "@/components/sections/SplitSection";
import { StackedSection } from "@/components/sections/StackedSection";
import { StatementSection } from "@/components/sections/StatementSection";
import { Scene3D } from "@/components/three/Scene3D";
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
        media={<Scene3D name="economy" priority />}
      />
      <Container className="pb-16 md:pb-24">
        <JourneyArrow />
      </Container>
      <SplitSection
        content={skillEconomy.how}
        line="circle"
        media={
          <Photo
            className="drift"
            item={photos.programming}
            sizes="(min-width: 1024px) 45vw, 100vw"
            ratio="aspect-[4/3]"
          />
        }
      />
      <StackedSection content={skillEconomy.opportunities} line="economy">
        <IconCardGrid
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
      <StackedSection content={skillEconomy.earn} line="circle">
        <AudienceGrid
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
        />
      </StackedSection>
      <SplitSection
        content={skillEconomy.business}
        line="school"
        media={
          <Photo
            className="drift"
            item={photos.boardroom}
            sizes="(min-width: 1024px) 45vw, 100vw"
            ratio="aspect-[4/3]"
          />
        }
      />
      <StatementSection content={skillEconomy.rural} line="mentorship" />
      <CTABand
        content={contact.closing}
        line="economy"
        buttons={["Join SkillUp Circle", "Contact Our Team"]}
      />
    </>
  );
}
