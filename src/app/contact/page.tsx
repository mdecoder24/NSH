import {
  BookOpen,
  Building2,
  GraduationCap,
  HeartHandshake,
  LineChart,
  School,
  Users,
} from "lucide-react";
import { contact } from "@/content/contact";
import { ContactForms } from "@/components/forms/ContactForms";
import { ContactDetails } from "@/components/layout/ContactDetails";
import { Container } from "@/components/layout/Container";
import { AudienceGrid } from "@/components/sections/AudienceGrid";
import { CTABand } from "@/components/sections/CTABand";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { StackedSection } from "@/components/sections/StackedSection";
import { pageMetadata } from "@/lib/seo";
import { sentences } from "@/lib/sentences";

export const metadata = pageMetadata({
  title: "Contact",
  description: contact.hero.intro[1] ?? "",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <Container className="pt-12 pb-16 md:pt-20 md:pb-24">
        <h1 className="max-w-5xl text-h1">
          {sentences(contact.hero.title).map((s) => (
            <span key={s} className="md:block">
              {s}{" "}
            </span>
          ))}
        </h1>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div>
            <div className="space-y-4">
              {contact.hero.intro.map((p, i) => (
                <p
                  key={p}
                  className={i === 0 ? "text-lead text-ink" : undefined}
                >
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-10 border-t border-line pt-8">
              <h2 className="text-h3">{contact.touch.title}</h2>
              {contact.touch.intro.map((p) => (
                <p key={p} className="mt-2">
                  {p}
                </p>
              ))}
              <ContactDetails className="mt-6" />
            </div>
          </div>
          <div id={contact.form.id}>
            <SectionHeading
              title={contact.form.title}
              intro={contact.form.intro}
              line="school"
              className="mb-8"
            />
            <ContactForms />
          </div>
        </div>
      </Container>
      <StackedSection content={contact.connect} line="mentorship" />
      <StackedSection content={contact.partner} line="circle">
        <AudienceGrid
          cards={contact.partner.cards}
          icons={[
            School,
            BookOpen,
            GraduationCap,
            Building2,
            HeartHandshake,
            LineChart,
            Users,
          ]}
        />
      </StackedSection>
      <StackedSection content={contact.together} line="school" />
      <CTABand
        content={contact.closing}
        line="school"
        buttons={["Become a Mentor", "Join SkillUp Circle"]}
      />
    </>
  );
}
