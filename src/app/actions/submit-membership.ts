"use server";

import type { FormState } from "@/lib/formState";
import { membershipSchema } from "@/lib/schemas/membership";
import { submitLead } from "@/lib/submitLead";
import { splitList } from "@/lib/splitList";

export async function submitMembership(
  _previous: FormState | null,
  formData: FormData,
): Promise<FormState> {
  return submitLead({
    formData,
    schema: membershipSchema,
    table: "membership_interest",
    subject: "New SkillUp Circle interest",
    toRow: (d) => ({ ...d, interests: splitList(d.interests) }),
  });
}
