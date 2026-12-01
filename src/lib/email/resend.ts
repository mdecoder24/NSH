import "server-only";
import { Resend } from "resend";
import { site } from "@/config/site";

export type LeadEmail = {
  subject: string;
  replyTo: string;
  name: string;
  fields: Record<string, unknown>;
};

const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ").slice(0, 120);

/** Team notification and auto-reply. Failures are logged and never surface to the visitor (FLOW §2). */
export async function sendLeadEmails({
  subject,
  replyTo,
  name,
  fields,
}: LeadEmail) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  const inbox = process.env.EMAIL_TEAM_INBOX;
  if (!key || !from || !inbox) {
    console.error("Email skipped: Resend environment variables are not set");
    return;
  }
  const resend = new Resend(key);
  const body = Object.entries(fields)
    .map(
      ([k, v]) =>
        `${k.replace(/_/g, " ")}: ${Array.isArray(v) ? v.join(", ") : String(v)}`,
    )
    .join("\n");
  const jobs = [
    resend.emails.send({
      from,
      to: inbox.split(",").map((s) => s.trim()),
      replyTo,
      subject: oneLine(`${subject} – ${name}`),
      text: body,
    }),
  ];
  if (process.env.VERCEL_ENV !== "preview") {
    jobs.push(
      resend.emails.send({
        from,
        to: replyTo,
        subject: `Thank you for contacting ${site.name}`,
        text: `Thank you for contacting ${site.name}. We'll get back to you within 2 working days.\n\n${site.name}\n${site.tagline}`,
      }),
    );
  }
  for (const result of await Promise.allSettled(jobs)) {
    if (result.status === "rejected")
      console.error("Email failed", result.reason);
    else if (result.value.error)
      console.error("Email failed", result.value.error.message);
  }
}
