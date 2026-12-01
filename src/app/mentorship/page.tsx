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
import { RailPage } from "@/components/layout/RailPage";
import { InfoGrid } from "@/components/sections/InfoGrid";
import { CTABand } from "@/components/sections/CTABand";
import { Hero } from "@/components/sections/Hero";
import { SplitSection } from "@/components/sections/SplitSection";
import { StackedSection } from "@/components/sections/StackedSection";
import { StatementSection } from "@/components/sections/StatementSection";
import { StepFlow } from "@/components/sections/StepFlow";
import { Container } from "@/components/layout/Container";
import { photos } from "@/config/gallery";
import { Scene3D } from "@/components/three/Scene3D";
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
        media={<Scene3D name="mentorship" priority />}
      />
      <Container className="pb-16 md:pb-24">
        <CareerPathway />
      </Container>
      <RailPage
        line="mentorship"
        sections={[
          mentorship.why,
          mentorship.offers,
          mentorship.masterclasses,
          mentorship.career,
          mentorship.approach,
          mentorship.network,
          mentorship.rural,
          mentorship.mentor,
          mentorship.partner,
        ]}
      >
        <SplitSection
          content={mentorship.why}
          line="mentorship"
          media={
            <Photo
              className="drift"
              item={photos.boardroom}
              sizes="(min-width: 1024px) 45vw, 100vw"
              ratio="aspect-[3/2] md:aspect-[2/1]"
            />
          }
        />
        <StackedSection content={mentorship.offers} line="mentorship">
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
        </StackedSection>
        <SplitSection
          content={mentorship.masterclasses}
          line="mentorship"

          media={
            <Photo
              className="drift"
              item={photos.interaction}
              sizes="(min-width: 1024px) 45vw, 100vw"
              ratio="aspect-[3/2] md:aspect-[2/1]"
            />
          }
        />
        <SplitSection
          content={mentorship.career}
          line="mentorship"
          media={
            <Photo
              className="drift"
              item={photos.audience}
              sizes="(min-width: 1024px) 45vw, 100vw"
              ratio="aspect-[3/2] md:aspect-[2/1]"
            />
          }
        />
        <StackedSection content={mentorship.approach} line="mentorship">
          <StepFlow steps={mentorship.approach.cards} line="mentorship" />
        </StackedSection>
        <StackedSection content={mentorship.network} line="mentorship" />
        <SplitSection
          content={mentorship.rural}
          line="mentorship"
          media={
            <Photo
              className="drift"
              item={photos.programming}
              sizes="(min-width: 1024px) 45vw, 100vw"
              ratio="aspect-[3/2] md:aspect-[2/1]"
            />
          }
        />
        <SplitSection
          content={mentorship.mentor}
          line="mentorship"
          media={
            <Photo
              className="drift"
              item={photos.lecture}
              sizes="(min-width: 1024px) 45vw, 100vw"
              ratio="aspect-[3/2] md:aspect-[2/1]"
            />
          }
        />
        <StatementSection content={mentorship.partner} line="mentorship" />
      </RailPage>
      <CTABand
        content={mentorship.cta}
        line="mentorship"
        buttons={["Become a Mentor", "Contact Our Team"]}
      />
    </>
  );
}
