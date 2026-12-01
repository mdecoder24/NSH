import { z } from "zod";
import { mentoringModes, valuesOf } from "@/config/forms";
import {
  consentField,
  emailField,
  nameField,
  optionalText,
  phoneField,
} from "@/lib/schemas/common";

export const mentorSchema = z.object({
  full_name: nameField,
  email: emailField,
  phone: phoneField,
  linkedin_url: z
    .union([
      z.literal(""),
      z
        .string()
        .trim()
        .url("Enter a full link, starting with https://")
        .max(300)
        .refine(
          (v) => v.startsWith("https://"),
          "Enter a full link, starting with https://",
        ),
    ])
    .optional()
    .default(""),
  current_role: nameField,
  organisation: optionalText(),
  expertise: z
    .string()
    .trim()
    .min(2, "Enter at least one area")
    .max(300, "Use 300 characters or fewer"),
  experience_years: z.preprocess(
    (v) => (v === "" || v === null ? undefined : Number(v)),
    z
      .number({
        required_error: "Enter a number of years",
        invalid_type_error: "Enter a number of years",
      })
      .int("Enter whole years")
      .min(0, "Enter 0 or more")
      .max(60, "Enter 60 or fewer"),
  ),
  mentoring_mode: z.enum(valuesOf(mentoringModes), {
    errorMap: () => ({ message: "Choose one" }),
  }),
  city: nameField,
  bio: z
    .string()
    .trim()
    .min(10, "Write at least 10 characters")
    .max(2000, "Use 2,000 characters or fewer"),
  consent: consentField,
});
