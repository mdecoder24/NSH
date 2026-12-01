import { mentorship } from "@/content/mentorship";
import { MentorForm } from "@/components/forms/MentorForm";
import { Container } from "@/components/layout/Container";
import { FeatureList } from "@/components/sections/FeatureList";
import { pageMetadata } from "@/lib/seo";

const { mentor } = mentorship;

export const metadata = pageMetadata({
  title: mentor.label,
  description: mentor.intro[1] ?? "",
  path: "/become-a-mentor",
});

export default function BecomeAMentorPage() {
  return (
    <Container className="grid gap-12 pt-12 pb-16 md:pt-20 md:pb-24 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
      <div>
        <h1 className="text-h1">{mentor.title}</h1>
        <div className="mt-6 mb-6 space-y-4">
          {mentor.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <FeatureList items={mentor.items} line="mentorship" />
      </div>
      <MentorForm />
    </Container>
  );
}
