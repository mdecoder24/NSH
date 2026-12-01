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
import { InfoGrid } from "@/components/sections/InfoGrid";
import { CTABand } from "@/components/sections/CTABand";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { SectionBox } from "@/components/sections/SectionBox";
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
      <Container className="pt-10 pb-16 md:pt-14 md:pb-24">
        <h1 className="text-h1">
          {sentences(contact.hero.title).map((s) => (
            <span key={s} className="md:block">
              {s}{" "}
            </span>
          ))}
        </h1>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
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
            <div className="mt-8 rounded-card bg-mist p-7">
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
      <div className="pb-4">
        <Container className="grid gap-5 md:gap-6">
          <SectionBox content={contact.connect} line="school" />
          <SectionBox content={contact.partner} line="school">
            <InfoGrid
              line="school"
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
          </SectionBox>
          <SectionBox content={contact.together} line="school" />
        </Container>
      </div>
      <CTABand
        content={contact.closing}
        line="school"
        buttons={["Become a Mentor", "Join SkillUp Circle"]}
      />
    </>
  );
}
