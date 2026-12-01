import type { CSSProperties } from "react";
import { about } from "@/content/about";
import { contact } from "@/content/contact";
import { mentorship } from "@/content/mentorship";
import { school } from "@/content/school";
import { skillEconomy } from "@/content/skill-economy";
import { skillupCircle } from "@/content/skillup-circle";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ArrowLink } from "@/components/sections/ArrowLink";
import { BharatSection } from "@/components/sections/BharatSection";
import { CTABand } from "@/components/sections/CTABand";
import { Highlight } from "@/components/hand/Highlight";
import { Mark } from "@/components/hand/Mark";
import { Print } from "@/components/hand/Print";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { PhotoString } from "@/components/sections/PhotoString";
import { PillarJourney } from "@/components/sections/PillarJourney";
import { Register } from "@/components/sections/Register";
import { photos } from "@/config/gallery";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { getGallery } from "@/lib/gallery";
import { pageMetadata } from "@/lib/seo";
import { lastWords } from "@/lib/lastWords";
import { sentences } from "@/lib/sentences";

export const revalidate = 3600;

export const metadata = pageMetadata({
  title: about.intro.title,
  description: about.intro.intro[0] ?? "",
  path: "/",
});

const pillarText = {
  school: { title: school.hero.title, body: school.hero.intro[1] ?? "" },
  mentorship: {
    title: mentorship.hero.title,
    body: mentorship.hero.intro[3] ?? "",
  },
  circle: {
    title: skillupCircle.hero.title,
    body: skillupCircle.hero.intro[0] ?? "",
  },
  economy: {
    title: skillEconomy.hero.intro[0] ?? "",
    body: skillEconomy.hero.intro[2] ?? "",
  },
};

const marks = ["underline", "wave", "circle"] as const;

export default async function HomePage() {
  const gallery = await getGallery();
  return (
    <>
      <div className="paper paper-grid">
        <Container className="grid items-center gap-x-12 gap-y-16 pt-14 pb-24 md:pt-20 md:pb-28 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <h1 className="text-hero">
              {sentences(about.intro.title).map((s, i) => {
                const [head, tail] = lastWords(s);
                return (
                  <span
                    key={s}
                    className={
                      i === 2 ? "mt-3 block font-hand text-primary" : "block"
                    }
                  >
                    {head}
                    <Mark kind={marks[i] ?? "underline"} delay={i * 2}>
                      {tail}
                    </Mark>{" "}
                  </span>
                );
              })}
            </h1>
            <p className="enter-up mt-10 max-w-xl text-lead text-ink">
              {about.intro.intro[0]}
            </p>
            <CtaButtons
              labels={["Partner With Us", "Join SkillUp Circle"]}
              className="enter-up mt-8"
            />
          </div>
          <div className="relative mx-auto w-full max-w-lg pb-24 sm:pb-32">
            <div className="land" style={{ "--i": 0 } as CSSProperties}>
              <Print
                item={photos.audience}
                sizes="(min-width: 1024px) 480px, 90vw"
                priority
                tilt={2}
                tape="corners"
              />
            </div>
            <div
              className="land absolute bottom-0 left-0 w-[46%] lg:-left-10"
              style={{ "--i": 2 } as CSSProperties}
            >
              <Print
                item={photos.programming}
                sizes="(min-width: 1024px) 240px, 45vw"
                ratio="aspect-[4/5]"
                tilt={-5}
              />
            </div>
            <div
              className="land absolute right-0 bottom-2 w-[44%] lg:-right-4"
              style={{ "--i": 3 } as CSSProperties}
            >
              <Print
                item={photos.boardroom}
                sizes="(min-width: 1024px) 240px, 45vw"
                tilt={5}
              />
            </div>
          </div>
        </Container>
      </div>

      <Section>
        <h2 className="mb-16 max-w-5xl text-h1 leading-snug lg:mb-28">
          <Highlight>{about.intro.intro[5] ?? ""}</Highlight>
        </h2>
        <PillarJourney text={pillarText} />
      </Section>

      <BharatSection />

      <PhotoString
        items={gallery}
        label="Our Activities & Impact"
        heading={
          <Container className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading title="Our Activities & Impact" line="school" />
            <ArrowLink href="/activities">Activities</ArrowLink>
          </Container>
        }
      />

      <Section paper="grid">
        <SectionHeading
          label={about.serve.label}
          title={about.serve.title}
          intro={about.serve.intro}
          line="school"
          wide
          className="mb-10 md:mb-14"
        />
        <Register cards={about.serve.cards} />
      </Section>

      <CTABand
        content={contact.closing}
        line="school"
        buttons={["Contact Our Team", "Become a Mentor"]}
      />
    </>
  );
}
