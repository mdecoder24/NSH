"use server";

import type { FormState } from "@/lib/formState";
import { enquirySchema } from "@/lib/schemas/enquiry";
import { submitLead } from "@/lib/submitLead";

export async function submitEnquiry(
  _previous: FormState | null,
  formData: FormData,
): Promise<FormState> {
  return submitLead({
    formData,
    schema: enquirySchema,
    table: "enquiries",
    subject: "New enquiry",
    arrayKeys: ["interests"],
    toRow: (d) => d,
  });
}
