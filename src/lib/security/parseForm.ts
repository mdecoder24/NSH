/** Turns FormData into a plain object, keeping the named keys as arrays and consent as a boolean. */
export function parseForm(formData: FormData, arrayKeys: string[] = []) {
  const result: Record<string, unknown> = {};
  for (const key of new Set(formData.keys())) {
    if (key.startsWith("$ACTION")) continue;
    result[key] = arrayKeys.includes(key)
      ? formData.getAll(key)
      : formData.get(key);
  }
  for (const key of arrayKeys) result[key] ??= [];
  const consent = formData.get("consent");
  result.consent = consent === "on" || consent === "true";
  return result;
}
