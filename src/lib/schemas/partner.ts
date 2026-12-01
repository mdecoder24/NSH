import { z } from "zod";
import { partnerTypes, requestTypes, valuesOf } from "@/config/forms";
import {
  consentField,
  emailField,
  messageField,
  nameField,
  phoneField,
} from "@/lib/schemas/common";

export const partnerSchema = z.object({
  org_name: nameField,
  contact_name: nameField,
  email: emailField,
  phone: phoneField,
  partner_type: z.enum(valuesOf(partnerTypes), {
    errorMap: () => ({ message: "Choose one" }),
  }),
  request_type: z.enum(valuesOf(requestTypes), {
    errorMap: () => ({ message: "Choose one" }),
  }),
  city: nameField,
  message: messageField,
  consent: consentField,
});
