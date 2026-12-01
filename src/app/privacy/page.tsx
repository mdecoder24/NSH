import { ContactDetails } from "@/components/layout/ContactDetails";
import { Container } from "@/components/layout/Container";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy",
  description:
    "How NovaSkillHub uses the details you send through this website.",
  path: "/privacy",
});

// Facts from FLOW §7.
const rows = [
  {
    data: "Name, email, phone, role, organisation, message",
    purpose: "To respond to your enquiry or application",
    kept: "24 months, then deleted or anonymised",
  },
  {
    data: "Interests, membership type, expertise",
    purpose: "To route your request to the right team",
    kept: "24 months, then deleted or anonymised",
  },
  {
    data: "A one-way hash of your IP address, never the address itself",
    purpose: "To limit repeated submissions",
    kept: "30 days",
  },
  {
    data: "Aggregated visit statistics, without cookies",
    purpose: "To understand traffic to this website",
    kept: "As set by our hosting provider, Vercel",
  },
];

export default function PrivacyPage() {
  return (
    <Container className="pt-12 pb-16 md:pt-20 md:pb-24">
      <h1 className="text-h1">Privacy notice</h1>
      <p className="mt-6 max-w-3xl text-lead text-ink">
        This notice explains what NovaSkillHub collects through this website,
        why, and for how long, in line with the Digital Personal Data Protection
        Act, 2023.
      </p>
      <h2 className="mt-16 text-h2">What we collect</h2>
      <ul className="mt-6 border-t border-line">
        {rows.map((r) => (
          <li
            key={r.data}
            className="grid gap-2 border-b border-line py-5 md:grid-cols-3 md:gap-8"
          >
            <span className="font-semibold text-ink">{r.data}</span>
            <span>{r.purpose}</span>
            <span>
              <span className="text-muted">Kept: </span>
              {r.kept}
            </span>
          </li>
        ))}
      </ul>
      <h2 className="mt-16 text-h2">How it is handled</h2>
      <div className="mt-4 max-w-3xl space-y-4">
        <p>
          Form details are sent only after you tick the consent box. They are
          stored in our Supabase database, which the public cannot read, and
          emailed to our team through Resend.
        </p>
        <p>
          You can withdraw your consent, or ask us to show, correct or delete
          your details, by contacting us.
        </p>
      </div>
      <h2 className="mt-16 text-h2">Contact</h2>
      <ContactDetails className="mt-6 max-w-xl" />
    </Container>
  );
}
