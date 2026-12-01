export const HONEYPOT_FIELD = "company_website";
export const STARTED_AT_FIELD = "started_at";
export const MIN_FILL_MS = 3000;

export function isHoneypotFilled(formData: FormData) {
  const value = formData.get(HONEYPOT_FIELD);
  return typeof value === "string" && value.trim() !== "";
}
