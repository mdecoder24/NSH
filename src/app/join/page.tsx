import { skillupCircle } from "@/content/skillup-circle";
import { MembershipForm } from "@/components/forms/MembershipForm";
import { Container } from "@/components/layout/Container";
import { pageMetadata } from "@/lib/seo";

const { join, membership } = skillupCircle;

export const metadata = pageMetadata({
  title: "Join SkillUp Circle",
  description: join.intro[1] ?? "",
  path: "/join",
});

export default function JoinPage() {
  return (
    <Container className="grid gap-12 pt-12 pb-16 md:pt-20 md:pb-24 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
      <div>
        <h1 className="text-h1">{join.title}</h1>
        <div className="mt-6 space-y-4">
          {join.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {membership.outro.map((p) => (
            <p key={p} className="border-l-4 border-growth pl-4 text-ink">
              {p}
            </p>
          ))}
        </div>
      </div>
      <MembershipForm />
    </Container>
  );
}
