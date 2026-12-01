"use server";

import type { FormState } from "@/lib/formState";
import { mentorSchema } from "@/lib/schemas/mentor";
import { submitLead } from "@/lib/submitLead";
import { splitList } from "@/lib/splitList";

export async function submitMentor(
  _previous: FormState | null,
  formData: FormData,
): Promise<FormState> {
  return submitLead({
    formData,
    schema: mentorSchema,
    table: "mentor_applications",
    subject: "New mentor application",
    toRow: (d) => ({ ...d, expertise: splitList(d.expertise) }),
  });
}
