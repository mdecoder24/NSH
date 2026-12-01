import "server-only";
import { headers } from "next/headers";
import { after } from "next/server";
import type { z } from "zod";
import { sendLeadEmails } from "@/lib/email/resend";
import type { FormState } from "@/lib/formState";
import { isHoneypotFilled } from "@/lib/security/honeypot";
import { clientIp, hashIp } from "@/lib/security/ipHash";
import { isFilledTooFast } from "@/lib/security/minFillTime";
import { parseForm } from "@/lib/security/parseForm";
import { isAllowed } from "@/lib/security/rateLimit";
import { createAdminClient } from "@/lib/supabase/server-admin";

type Lead = Record<string, unknown> & { email: string };

export type SubmitLeadOptions<S extends z.ZodTypeAny> = {
  formData: FormData;
  schema: S;
  table:
    | "enquiries"
    | "mentor_applications"
    | "partner_requests"
    | "membership_interest";
  subject: string;
  arrayKeys?: string[];
  toRow: (data: z.output<S>) => Lead;
};

/** The mandatory chain, in order: honeypot, fill time, zod, rate limit, insert, email (CONSTRAINTS §3.1). */
export async function submitLead<S extends z.ZodTypeAny>({
  formData,
  schema,
  table,
  subject,
  arrayKeys,
  toRow,
}: SubmitLeadOptions<S>): Promise<FormState> {
  if (isHoneypotFilled(formData)) return { ok: true };
  if (isFilledTooFast(formData)) return { ok: true };

  const parsed = schema.safeParse(parseForm(formData, arrayKeys));
  if (!parsed.success) {
    return {
      ok: false,
      fieldErrors: parsed.error.flatten().fieldErrors as Record<
        string,
        string[]
      >,
      message: "Check the highlighted fields and try again.",
    };
  }

  try {
    const row = toRow(parsed.data);
    const db = createAdminClient();
    const ipHash = hashIp(clientIp(await headers()));

    if (!(await isAllowed(db, table, ipHash))) {
      return {
        ok: false,
        message: "Too many requests. Please try again in an hour.",
      };
    }

    const { error } = await db
      .from(table)
      .insert({ ...row, status: "new", ip_hash: ipHash });
    if (error) throw new Error(`Insert into ${table} failed: ${error.message}`);

    const name = String(row.full_name ?? row.contact_name ?? "");
    after(() =>
      sendLeadEmails({ subject, replyTo: row.email, name, fields: row }),
    );
    return { ok: true };
  } catch (error) {
    console.error(error instanceof Error ? error.message : "Submission failed");
    return {
      ok: false,
      message:
        "Something went wrong, and your details were not sent. Please try again.",
    };
  }
}
