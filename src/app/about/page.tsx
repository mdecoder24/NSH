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
import { audienceIcons } from "@/components/sections/audienceIcons";
import { InfoGrid } from "@/components/sections/InfoGrid";
import { chapters } from "@/config/chapters";
import { Chapters } from "@/components/layout/Chapters";
import { SectionBox } from "@/components/sections/SectionBox";
import { CTABand } from "@/components/sections/CTABand";
import { Hero } from "@/components/sections/Hero";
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

      <Chapters names={chapters.about} line="school">
        <div className="grid gap-5 md:gap-6">
          <SectionBox content={about.vision} line="school" />
          <SectionBox
            content={about.mission}
            line="school"
            media={
              <Photo
                item={photos.interaction}
                sizes="(min-width: 1024px) 380px, 100vw"
                ratio="aspect-[4/3]"
              />
            }
          />
        </div>
        <div className="grid gap-5 md:gap-6">
          <SectionBox content={about.objectives} line="school">
            <InfoGrid
              cards={about.objectives.cards}
              icons={icons}
              line="school"
            />
          </SectionBox>
          <SectionBox
            content={about.philosophy}
            line="school"
            media={
              <Photo
                item={photos.lecture}
                sizes="(min-width: 1024px) 380px, 100vw"
                ratio="aspect-[4/3]"
              />
            }
          />
        </div>
        <div className="grid gap-5 md:gap-6">
          <SectionBox content={about.approach} line="school">
            <StepFlow steps={about.approach.cards} line="school" />
          </SectionBox>
        </div>
        <div className="grid gap-5 md:gap-6">
          <SectionBox content={about.serve} line="school">
            <InfoGrid
              cards={about.serve.cards}
              icons={audienceIcons}
              line="school"
            />
          </SectionBox>
          <SectionBox
            content={about.longTerm}
            line="school"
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
      <CTABand
        content={about.belief}
        line="school"
        buttons={["Partner With Us", "Contact Our Team"]}
      />
    </>
  );
}
