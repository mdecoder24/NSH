import { MIN_FILL_MS, STARTED_AT_FIELD } from "@/lib/security/honeypot";

export function isFilledTooFast(formData: FormData, now = Date.now()) {
  const startedAt = Number(formData.get(STARTED_AT_FIELD));
  if (!Number.isFinite(startedAt) || startedAt <= 0) return true;
  return now - startedAt < MIN_FILL_MS;
}
