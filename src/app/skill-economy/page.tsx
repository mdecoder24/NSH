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
import { InfoGrid } from "@/components/sections/InfoGrid";
import { chapters } from "@/config/chapters";
import { Chapters } from "@/components/layout/Chapters";
import { SectionBox } from "@/components/sections/SectionBox";
import { CTABand } from "@/components/sections/CTABand";
import { Hero } from "@/components/sections/Hero";
import { JourneyArrow } from "@/components/sections/JourneyArrow";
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
          <Photo
            item={photos.interaction}
            sizes="(min-width: 1024px) 45vw, 100vw"
            priority
          />
        }
      >
        <JourneyArrow />
      </Hero>
      <Chapters names={chapters.economy} line="economy">
        <div className="grid gap-5 md:gap-6">
          <SectionBox
            content={skillEconomy.how}
            line="economy"
            media={
              <Photo
                item={photos.programming}
                sizes="(min-width: 1024px) 380px, 100vw"
                ratio="aspect-[4/3]"
              />
            }
          />
        </div>
        <div className="grid gap-5 md:gap-6">
          <SectionBox content={skillEconomy.opportunities} line="economy">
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
          </SectionBox>
        </div>
        <div className="grid gap-5 md:gap-6">
          <SectionBox content={skillEconomy.earn} line="economy">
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
          </SectionBox>
        </div>
        <div className="grid gap-5 md:gap-6">
          <SectionBox
            content={skillEconomy.business}
            line="economy"
            media={
              <Photo
                item={photos.boardroom}
                sizes="(min-width: 1024px) 380px, 100vw"
                ratio="aspect-[4/3]"
              />
            }
          />
          <SectionBox content={skillEconomy.rural} line="economy" />
        </div>
      </Chapters>
      <CTABand
        content={contact.closing}
        line="economy"
        buttons={["Join SkillUp Circle", "Contact Our Team"]}
      />
    </>
  );
}
