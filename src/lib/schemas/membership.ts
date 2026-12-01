import { z } from "zod";
import { membershipTypes } from "@/config/membership";
import { valuesOf } from "@/config/forms";
import {
  consentField,
  emailField,
  nameField,
  optionalText,
  phoneField,
} from "@/lib/schemas/common";

export const membershipSchema = z.object({
  full_name: nameField,
  email: emailField,
  phone: phoneField,
  membership_type: z.enum(valuesOf(membershipTypes), {
    errorMap: () => ({ message: "Choose one" }),
  }),
  profession: nameField,
  city: nameField,
  interests: optionalText(300),
  message: optionalText(2000),
  consent: consentField,
});
