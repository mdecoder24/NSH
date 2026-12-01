"use server";

import type { FormState } from "@/lib/formState";
import { partnerSchema } from "@/lib/schemas/partner";
import { submitLead } from "@/lib/submitLead";

export async function submitPartner(
  _previous: FormState | null,
  formData: FormData,
): Promise<FormState> {
  return submitLead({
    formData,
    schema: partnerSchema,
    table: "partner_requests",
    subject: "New partnership request",
    toRow: (d) => d,
  });
}
