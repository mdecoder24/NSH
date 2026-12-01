import { z } from "zod";
import { interestValues } from "@/config/interests";
import {
  consentField,
  emailField,
  messageField,
  nameField,
  optionalText,
  phoneField,
  sourcePageField,
} from "@/lib/schemas/common";

export const enquirySchema = z.object({
  full_name: nameField,
  organisation: optionalText(),
  email: emailField,
  phone: phoneField,
  role: nameField,
  interests: z.array(z.enum(interestValues)).min(1, "Choose at least one"),
  message: messageField,
  source_page: sourcePageField,
  consent: consentField,
});
