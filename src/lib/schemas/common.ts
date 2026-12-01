import { z } from "zod";

export function normalisePhone(value: string) {
  const compact = value.replace(/[\s().-]/g, "");
  if (/^\+[1-9]\d{7,14}$/.test(compact)) return compact;
  const local = compact.replace(/^0/, "");
  return /^[6-9]\d{9}$/.test(local) ? `+91${local}` : compact;
}

export const nameField = z
  .string()
  .trim()
  .min(2, "Enter at least 2 characters")
  .max(100, "Use 100 characters or fewer");
export const emailField = z
  .string()
  .trim()
  .email("Enter a valid email address, like name@example.com")
  .max(200, "Use 200 characters or fewer");
export const phoneField = z
  .string()
  .trim()
  .transform(normalisePhone)
  .refine(
    (v) => /^\+[1-9]\d{7,14}$/.test(v),
    "Enter a valid phone number, like 98480 12345 or +91 98480 12345",
  );
export const messageField = z
  .string()
  .trim()
  .min(10, "Write at least 10 characters")
  .max(2000, "Use 2,000 characters or fewer");
export const optionalText = (max = 200) =>
  z
    .string()
    .trim()
    .max(max, `Use ${max} characters or fewer`)
    .optional()
    .default("");
export const consentField = z
  .boolean()
  .refine((v) => v, "Tick this box so we can contact you");
export const sourcePageField = z.string().max(200).optional().default("");
