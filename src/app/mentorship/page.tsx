import {
  Building2,
  Code2,
  Compass,
  FileText,
  Lightbulb,
  MessagesSquare,
  Presentation,
} from "lucide-react";
import { mentorship } from "@/content/mentorship";
import { Photo } from "@/components/gallery/Photo";
import { CareerPathway } from "@/components/sections/CareerPathway";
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
  title: "Mentorship & Career Development",
  description: mentorship.hero.intro[3] ?? "",
  path: "/mentorship",
});

export default function MentorshipPage() {
  return (
    <>
      <Hero
        content={mentorship.hero}
        line="mentorship"
        lead={2}
        media={
          <Photo
            item={photos.auditorium}
            sizes="(min-width: 1024px) 45vw, 100vw"
            priority
          />
        }
      >
        <CareerPathway />
      </Hero>
      <Chapters names={chapters.mentorship} line="mentorship">
        <div className="grid gap-5 md:gap-6">
          <SectionBox
            content={mentorship.why}
            line="mentorship"
            media={
              <Photo
                item={photos.boardroom}
                sizes="(min-width: 1024px) 380px, 100vw"
                ratio="aspect-[4/3]"
              />
            }
          />
          <SectionBox content={mentorship.offers} line="mentorship">
            <InfoGrid
              cards={mentorship.offers.cards}
              icons={[
                Presentation,
                Code2,
                MessagesSquare,
                Compass,
                FileText,
                Building2,
                Lightbulb,
              ]}
              line="mentorship"
            />
          </SectionBox>
        </div>
        <div className="grid gap-5 md:gap-6">
          <SectionBox
            content={mentorship.masterclasses}
            line="mentorship"

            media={
              <Photo
                item={photos.interaction}
                sizes="(min-width: 1024px) 380px, 100vw"
                ratio="aspect-[4/3]"
              />
            }
          />
          <SectionBox
            content={mentorship.career}
            line="mentorship"
            media={
              <Photo
                item={photos.audience}
                sizes="(min-width: 1024px) 380px, 100vw"
                ratio="aspect-[4/3]"
              />
            }
          />
        </div>
        <div className="grid gap-5 md:gap-6">
          <SectionBox content={mentorship.approach} line="mentorship">
            <StepFlow steps={mentorship.approach.cards} line="mentorship" />
          </SectionBox>
          <SectionBox content={mentorship.network} line="mentorship" />
        </div>
        <div className="grid gap-5 md:gap-6">
          <SectionBox
            content={mentorship.rural}
            line="mentorship"
            media={
              <Photo
                item={photos.programming}
                sizes="(min-width: 1024px) 380px, 100vw"
                ratio="aspect-[4/3]"
              />
            }
          />
          <SectionBox
            content={mentorship.mentor}
            line="mentorship"
            media={
              <Photo
                item={photos.lecture}
                sizes="(min-width: 1024px) 380px, 100vw"
                ratio="aspect-[4/3]"
              />
            }
          />
          <SectionBox content={mentorship.partner} line="mentorship" />
        </div>
      </Chapters>
      <CTABand
        content={mentorship.cta}
        line="mentorship"
        buttons={["Become a Mentor", "Contact Our Team"]}
      />
    </>
  );
}
